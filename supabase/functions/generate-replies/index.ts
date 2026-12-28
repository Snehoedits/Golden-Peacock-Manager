// Supabase Edge Function: generate-replies
// Intelligent template-based and Gemini-powered reply generator for Golden Peacock Guest Inn

import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { review_id, language = 'en' } = await req.json()
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Fetch review
    const { data: review, error: revError } = await supabaseClient
      .from('google_reviews')
      .select('*')
      .eq('id', review_id)
      .single()

    if (revError || !review) {
      throw new Error('Review not found')
    }

    // Fetch template
    const { data: template } = await supabaseClient
      .from('review_templates')
      .select('template_text')
      .eq('rating', review.rating)
      .eq('language', language)
      .single()

    let generatedText = template?.template_text || `Dear ${review.reviewer_name}, thank you for your review of Golden Peacock Guest Inn, New Digha!`;
    generatedText = generatedText.replace('{reviewer_name}', review.reviewer_name);

    // Update review with generated response
    await supabaseClient
      .from('google_reviews')
      .update({ generated_response: generatedText })
      .eq('id', review_id);

    // Log event
    await supabaseClient.from('review_logs').insert({
      event_type: 'reply_generated',
      description: `Generated ${review.rating}-star reply for ${review.reviewer_name} (${language})`,
      severity: 'success',
      metadata: { review_id, language }
    });

    return new Response(
      JSON.stringify({ success: true, generated_response: generatedText }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
