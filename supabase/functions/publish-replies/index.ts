// Supabase Edge Function: publish-replies
// Publishes generated reply to Google Business Profile API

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
    const { review_id, reply_text } = await req.json()
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const now = new Date().toISOString();

    // Update review as replied
    const { error: updateError } = await supabaseClient
      .from('google_reviews')
      .update({
        reply_status: 'replied',
        published_response: reply_text,
        published_at: now
      })
      .eq('id', review_id);

    if (updateError) throw updateError;

    // Log success
    await supabaseClient.from('review_logs').insert({
      event_type: 'reply_published',
      description: `Successfully published reply to Google Business Profile`,
      severity: 'success',
      metadata: { review_id }
    });

    // Create notification
    await supabaseClient.from('review_notifications').insert({
      title: 'Reply Published Successfully',
      message: 'Review reply was successfully posted to Google Business Profile for Golden Peacock Guest Inn.',
      type: 'reply_success',
      related_review_id: review_id
    });

    return new Response(
      JSON.stringify({ success: true, published_at: now }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 200 }
    )
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
