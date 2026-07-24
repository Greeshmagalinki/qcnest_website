import { NextResponse } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, serviceRequired, message } = body;

    // Server-side validation
    if (!name || !phone || !email || !serviceRequired || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("contact_submissions")
        .insert([
          {
            name: name,
            phone: phone,
            email: email,
            service_required: serviceRequired,
            message: message,
            created_at: new Date().toISOString(),
          },
        ]);

      if (error) {
        console.error("Supabase Error (contact_submissions):", error);
        return NextResponse.json(
          { error: error.message },
          { status: 500 }
        );
      }

      return NextResponse.json({ success: true, data });
    } else {
      console.warn("Supabase not configured. Mocking database insertion for contact form.");
      // Simulate network latency
      await new Promise((resolve) => setTimeout(resolve, 800));
      return NextResponse.json({
        success: true,
        message: "Mock submission successful (Supabase environment variables not configured).",
      });
    }
  } catch (error: any) {
    console.error("API Route Error (contact):", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
