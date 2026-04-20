import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
  // IMPORTANT: dangerouslyAllowBrowser is acceptable here for a prototype.
  // In production this call should move to a backend server so the API key
  // is never exposed client-side.
})

// ─── Color description helper ─────────────────────────────────────────────────

function describeColors(hexArray) {
  if (!hexArray.length) return 'warm and neutral'

  const descriptions = hexArray.map(hex => {
    const h = hex.replace('#', '')
    const r = parseInt(h.slice(0, 2), 16)
    const g = parseInt(h.slice(2, 4), 16)
    const b = parseInt(h.slice(4, 6), 16)

    if (r > 180 && g < 130 && b < 130) return 'rich burgundy and wine'
    if (r > 200 && g > 160 && b < 120) return 'warm amber and caramel'
    if (r > 220 && g > 180 && b > 160) return 'dusty rose and blush'
    if (r < 80  && g < 80  && b > 120) return 'deep midnight and charcoal'
    if (r < 100 && g < 100 && b < 100) return 'deep midnight and charcoal'
    if (r > 200 && g > 200 && b > 180) return 'soft ivory and cream'
    if (r > 180 && g > 160 && b < 80)  return 'golden and champagne'
    if (r < 130 && g > 140 && b < 130) return 'sage and botanical green'
    if (r < 120 && g < 150 && b > 180) return 'dusty blue and slate'
    return 'warm and neutral'
  })

  // Deduplicate and join
  return [...new Set(descriptions)].slice(0, 3).join(', ')
}

// ─── Prompt builder ───────────────────────────────────────────────────────────

function buildPrompt(event) {
  const eventType  = event.type
  const themeWords = event.themeWords.join(', ')

  const confirmedVendorDetails = event.confirmedVendors
    .map(v => `${v.name} (${v.category})`)
    .join(', ')

  const styleTags = [...new Set(
    event.confirmedVendors.flatMap(v => v.styleTags)
  )].join(', ')

  const colorDescriptions = describeColors(
    event.confirmedVendors.flatMap(v => v.colorPalette.slice(0, 2))
  )

  let prompt = `Create a stunning, editorial mood board image for a ${eventType} event. `

  prompt += `The overall aesthetic should feel ${themeWords}. `

  if (event.confirmedVendors.length > 0) {
    prompt += `The event features these confirmed vendors: ${confirmedVendorDetails}. `
    prompt += `Incorporate visual elements that evoke: ${styleTags}. `
    prompt += `The color palette should draw from ${colorDescriptions} tones. `
  } else {
    prompt += `This is a fresh event just getting started — create a soft, aspirational mood board that captures the ${themeWords} feeling. `
  }

  prompt += `Style: high-end Pinterest mood board, overlapping editorial photography, rich textures, warm and atmospheric. No text, no words, no labels anywhere in the image. Photorealistic. Wide landscape format.`

  return prompt
}

// ─── Main export ──────────────────────────────────────────────────────────────

async function generateVisionBoard(event) {
  console.log('[svc-1] generateVisionBoard entered')

  if (!import.meta.env.VITE_OPENAI_API_KEY) {
    console.error('[svc-2] API key missing — VITE_OPENAI_API_KEY is not set')
    return null
  }
  console.log('[svc-2] API key present, length:', import.meta.env.VITE_OPENAI_API_KEY.length)

  try {
    const prompt = buildPrompt(event)
    console.log('[svc-3] prompt built:', prompt.slice(0, 120), '...')

    console.log('[svc-4] firing DALL-E API call...')
    const response = await client.images.generate({
      model:           'dall-e-3',
      prompt:          prompt,
      n:               1,
      size:            '1792x1024',
      quality:         'standard',
      style:           'natural',
      response_format: 'b64_json',
    })

    console.log('[svc-5] API response received')
    const base64 = `data:image/png;base64,${response.data[0].b64_json}`
    console.log('[svc-6] base64 length:', base64.length)
    return base64

  } catch (error) {
    console.error('[svc-5] DALL-E call failed:', error.message, error)
    return null
  }
}

export { generateVisionBoard }
