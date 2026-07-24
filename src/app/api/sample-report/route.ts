import { NextResponse } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, city } = body;

    // Server-side validation
    if (!fullName || !phone || !email || !city) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from("sample_report_requests")
        .insert([
          {
            full_name: fullName,
            phone_number: phone,
            email_address: email,
            city: city,
            created_at: new Date().toISOString(),
          },
        ]);

      if (error) {
        console.error("Supabase Error (sample_report_requests):", error);
        return NextResponse.json(
          { error: error.message },
          { status: 500 }
        );
      }

      return NextResponse.json({ success: true, data });
    } else {
      console.warn("Supabase not configured. Mocking database insertion for sample report request.");
      // Simulate minor network delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      return NextResponse.json({
        success: true,
        message: "Mock insertion successful (Supabase environment variables not configured).",
      });
    }
  } catch (error: any) {
    console.error("API Route Error (sample-report):", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
