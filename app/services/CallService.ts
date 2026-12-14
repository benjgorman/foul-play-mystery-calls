import { chiefScript, chiefSummary, inspector, suspectProfiles } from "../config/caseFile";
import { getSimulatedCall, getSnapshot, startSimulatedCall, summarise } from "./SimulatedCalls";

// Calls are simulated unless this is explicitly switched on, so nobody spends credits by accident.
export const LIVE_CALLS = import.meta.env.VITE_LIVE_CALLS === "true";

// API key and endpoints. The key is left out of simulated builds.
const API_KEY = LIVE_CALLS ? import.meta.env.VITE_BLAND_AI_API_KEY : "";
const BASE_URL = "https://api.bland.ai/v1/calls";
const US_BASE_URL = "https://us.api.bland.ai/v1/calls";

// Types
export interface Suspect {
  name: string;
  id?: string;  // Now optional
  color?: string;
  image?: string;
  voice_id?: string;
  characterInstruction?: string;
}

export interface CallLogEntry {
  suspect: string;
  callId: string;
  startTime: string;
  endTime: string;
  duration: string;
  status: string;
  color: string;
  summary?: string;
}

interface CallResponse {
  call_id?: string;
  status?: string;
  summary?: string;
  transcript?: string;
  error?: string;
}

// Modify initiateSuspectCall to handle both pathway and non-pathway scenarios

export async function initiateSuspectCall(
  phoneNumber: string, 
  suspect: Suspect
): Promise<CallResponse> {
  if (!LIVE_CALLS) {
    const profile = suspectProfiles.find((p) => p.name === suspect.name);
    if (!profile) return { error: "Unknown suspect" };
    return {
      call_id: startSimulatedCall({
        caller: profile.name,
        image: profile.image,
        script: profile.script,
        summary: profile.summary,
      }),
    };
  }

  try {
    // Base call options
    const callOptions: any = {
      phone_number: phoneNumber,
      voice: suspect.voice_id
    };
    
    // Check if we're using a pathway or character instruction
    if (suspect.id) {
      // Using pathway
      callOptions.task = `Call from ${suspect.name}`;
      callOptions.pathway_id = suspect.id;
    } else {
      // Using character instruction
      callOptions.task = suspect.characterInstruction;
      callOptions.first_message = `Hello, this is ${suspect.name}. I understand you're investigating what happened to Lord Taupe?`;
      
      // Add conversation design for non-pathway calls
      callOptions.conversation_design = {
        agent_greeting: `Hello, this is ${suspect.name}. I understand you're investigating what happened to Lord Taupe?`,
        agent_closing: "I really must go now, goodbye.",
        behavior: {
          timeout_seconds: 20,
          termination_conditions: [
            "MENTION_GOODBYE",
            "MENTION_HANGING_UP"
          ]
        }
      };
    }

    const options = {
      method: "POST",
      headers: {
        Authorization: API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(callOptions),
    };

    const response = await fetch(US_BASE_URL, options);
    return await response.json();
  } catch (error) {
    console.error("Error initiating suspect call:", error);
    return { error: (error as Error).message || "Failed to initiate call" };
  }
}

// Check status of any call
export async function checkCallStatus(callId: string): Promise<CallResponse> {
  const simulated = getSimulatedCall(callId);
  if (simulated) {
    const { status } = getSnapshot(simulated);
    return status === "completed" ? { status, summary: summarise(simulated) } : { status };
  }

  try {
    const response = await fetch(`${BASE_URL}/${callId}`, {
      method: "GET",
      headers: {
        Authorization: API_KEY,
      },
    });
    return await response.json();
  } catch (error) {
    console.error("Error checking call status:", error);
    return { error: (error as Error).message || "Failed to check call status" };
  }
}

// Initiate a call with the Chief Inspector
export async function initiateChiefCall(
  phoneNumber: string,
  accusation: string,
  selectedWeapon: string
): Promise<CallResponse> {
  if (!LIVE_CALLS) {
    return {
      call_id: startSimulatedCall({
        caller: inspector.name,
        image: inspector.image,
        script: chiefScript(accusation, selectedWeapon),
        summary: chiefSummary(accusation, selectedWeapon),
      }),
    };
  }

  try {
    const options = {
      method: "POST",
      headers: {
        Authorization: API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone_number: phoneNumber,
        task: `Call from ${inspector.name} regarding the accusation against ${accusation} with the ${selectedWeapon}`,
        initial_message: `Hello detective. This is ${inspector.name}. I've received your arrest warrant for ${accusation} using the ${selectedWeapon} as the murder weapon. I need you to walk me through your evidence and reasoning. Why do you believe ${accusation} is guilty? What evidence links them to the crime scene? And how did they use the ${selectedWeapon}?`
      }),
    };

    const response = await fetch(US_BASE_URL, options);
    return await response.json();
  } catch (error) {
    console.error("Error initiating chief call:", error);
    return { error: (error as Error).message || "Failed to initiate chief call" };
  }
}

// Calculate duration between start and end times
export function calculateCallDuration(startTime: Date, endTime: Date): string {
  const durationMs = endTime.getTime() - startTime.getTime();
  const durationSec = Math.floor(durationMs / 1000);
  const minutes = Math.floor(durationSec / 60);
  const seconds = durationSec % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Extract summary from call data 
export function extractSummaryFromCall(data: CallResponse): string {
  if (data.summary) {
    return data.summary;
  } else if (data.transcript && data.transcript.length > 0) {
    return data.transcript.slice(0, 150) + "...";
  }
  return "";
}

// Create a call log entry
export function createCallLogEntry(
  suspect: string,
  callId: string,
  startTime: Date,
  endTime: Date,
  status: string = "Completed",
  color: string = "",
  summary: string = ""
): CallLogEntry {
  return {
    suspect,
    callId,
    startTime: startTime.toLocaleTimeString('en-GB'),
    endTime: endTime.toLocaleTimeString('en-GB'),
    duration: calculateCallDuration(startTime, endTime),
    status,
    color,
    summary: summary || "Generating summary..."
  };
}