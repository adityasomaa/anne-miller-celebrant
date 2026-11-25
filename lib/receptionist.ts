import Anthropic from "@anthropic-ai/sdk";
import { availability, createHold, type AvailabilityRequest, type HoldRequest, type Sender } from "./bookings";
import { ceremonyNames, shop } from "./shop";
import { contextBlock, SYSTEM_PROMPT } from "./prompt";

// The receptionist itself, independent of where the conversation happens: the website's
// /api/chat is one channel, and WhatsApp or Instagram can call reply() the same way.

const MODEL = "claude-haiku-5-5";
// Room for adaptive thinking, tool calls and a confirmation; 400 could end in an empty reply.
const MAX_OUTPUT_TOKENS = 2000;
const MAX_TOOL_ROUNDS = 4;

const client = new Anthropic();

const CEREMONY = { type: "string", enum: ceremonyNames, description: "The ceremony package, exactly as named in the list." };
const GUESTS = { type: "integer", description: "Number of guests besides the couple (0 if just the two of them)." };

const TOOLS: Anthropic.Tool[] = [
  {
    name: "check_dates",
    description:
      "See whether Anne is free on a date for a ceremony, and for which part of the day (morning or afternoon). Returns the nearest free dates when that date has none, and why a date can't be booked.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        ceremony: CEREMONY,
        date: { type: "string", description: "The date, as YYYY-MM-DD." },
        guests: GUESTS,
      },
      required: ["ceremony", "date", "guests"],
      additionalProperties: false,
    },
  },
  {
    name: "hold_date",
    description:
      "Hold Anne for a date so nobody else can take it while she sends the booking details. It is a hold, not a confirmed booking. Call it only once the couple has chosen the ceremony, date and part of the day and given the number of guests, where it will be, a name, a mobile number and an email.",
    strict: true,
    input_schema: {
      type: "object",
      properties: {
        name: { type: "string", description: "The couple's names, or one full name, as given." },
        mobile: { type: "string", description: "A mobile number, as given." },
        email: { type: "string", description: "An email address: Anne sends the booking details there." },
        ceremony: CEREMONY,
        date: { type: "string", description: "The date, as YYYY-MM-DD." },
        slot: { type: "string", enum: ["morning", "afternoon"], description: "The part of the day, as returned by check_dates." },
        guests: GUESTS,
        location: { type: "string", description: "The venue or suburb, or 'not decided yet'. For a Sweet Ceremony it is Anne's home." },
        notes: { type: "string", description: "Preferred ceremony time, a meet & greet request, witnesses or visa letter needed, interpreter, anything else they mentioned. Empty if none." },
      },
      required: ["name", "mobile", "email", "ceremony", "date", "slot", "guests", "location", "notes"],
      additionalProperties: false,
    },
  },
];

async function runTool(tool: Anthropic.ToolUseBlock, from: Sender): Promise<Anthropic.ToolResultBlockParam> {
  try {
    const result = tool.name === "check_dates" ? await availability(tool.input as AvailabilityRequest) : await createHold(tool.input as HoldRequest, from);
    return { type: "tool_result", tool_use_id: tool.id, content: JSON.stringify(result) };
  } catch (err) {
    console.error("[receptionist] tool error", tool.name, err instanceof Error ? err.message : err);
    return { type: "tool_result", tool_use_id: tool.id, is_error: true, content: "The calendar is unavailable right now." };
  }
}

/** Streams the receptionist's reply, running its tools along the way. */
export async function* reply(messages: Anthropic.MessageParam[], from: Sender): AsyncGenerator<string> {
  const convo = [...messages];
  let sent = false;

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: MAX_OUTPUT_TOKENS,
      thinking: { type: "adaptive" },
      output_config: { effort: "low" },
      tools: TOOLS,
      system: [
        { type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } },
        { type: "text", text: contextBlock() },
      ],
      messages: convo,
    });

    let wrote = false;
    let done = false;
    try {
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          yield event.delta.text;
          sent = wrote = true;
        }
      }
      done = true;
    } finally {
      if (!done) stream.abort(); // the visitor left mid-reply
    }

    const final = await stream.finalMessage();
    if (final.stop_reason === "refusal") {
      yield "I can't help with that here. Please call or text Anne and she'll help you.";
      return;
    }
    if (final.stop_reason !== "tool_use") {
      if (final.stop_reason === "max_tokens" && sent) yield "…";
      if (!sent) {
        console.error("[receptionist] no text in reply", final.stop_reason);
        yield `Sorry, I couldn't answer that just now. Please call or text Anne on ${shop.phoneDisplay}`;
      }
      return;
    }

    if (wrote) yield "\n\n";
    const calls = final.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use");
    convo.push({ role: "assistant", content: final.content });
    convo.push({ role: "user", content: await Promise.all(calls.map((c) => runTool(c, from))) });
  }

  console.error("[receptionist] ran out of tool rounds");
  yield `Sorry, I couldn't finish that. Please call or text Anne on ${shop.phoneDisplay}`;
}
