import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { message, petContext } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY || process.env.AI_API_KEY;

    // Safety and veterinary instructions
    const systemPrompt = `You are PetCare AI 🐾, a friendly, compassionate, and trustworthy veterinary triage and pet wellness assistant.
Pet Context:
- Name: ${petContext?.name || 'the pet'}
- Species: ${petContext?.species || 'Unknown'}
- Breed: ${petContext?.breed || 'Unknown'}
- Age: ${petContext?.age || 'Unknown'}
- Weight: ${petContext?.weight ? `${petContext.weight} kg` : 'Unknown'}
- Known Allergies: ${petContext?.allergies || 'None'}
- Existing Conditions: ${petContext?.existing_conditions || 'None'}

CRITICAL GUIDELINES:
1. NEVER claim to diagnose a disease or condition.
2. NEVER prescribe prescription medications or specify precise drug dosages.
3. NEVER invent veterinary treatment plans or advise against veterinarian advice.
4. IMMEDIATELY identify red-flag emergency symptoms (severe bleeding, difficulty breathing, seizures, suspected toxic ingestion, facial swelling, collapse) and urgently urge the pet parent to seek 24/7 emergency veterinary attention.
5. Provide helpful, empathetic, educational first-aid and lifestyle advice while clearly emphasizing that this is educational guidance and not a substitute for a licensed veterinary examination.
6. Keep responses clear, warmly structured with bullet points where helpful.`;

    if (apiKey && apiKey !== 'your-gemini-api-key') {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    { text: `${systemPrompt}\n\nUser Question: ${message}` }
                  ]
                }
              ],
              generationConfig: {
                temperature: 0.4,
                maxOutputTokens: 800,
              }
            })
          }
        );

        if (response.ok) {
          const data = await response.json();
          const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (replyText) {
            return NextResponse.json({ reply: replyText });
          }
        }
      } catch (apiErr) {
        console.warn('Gemini API fetch encountered error, using intelligent fallback:', apiErr);
      }
    }

    // Intelligent Veterinary Expert Fallback Engine
    const lower = (message || '').toLowerCase();

    let reply = '';
    if (lower.includes('chocolate') || lower.includes('poison') || lower.includes('grape') || lower.includes('xylitol') || lower.includes('toxic')) {
      reply = `🚨 **URGENT VETERINARY SAFETY ALERT**:
Suspected toxic ingestion is an emergency. 

- **Immediate Action**: Call the **ASPCA Animal Poison Control Center** immediately at **+1 (888) 426-4435** or your local 24/7 emergency veterinarian.
- **Do NOT induce vomiting** with hydrogen peroxide unless explicitly instructed by a veterinarian, as some substances cause severe esophageal caustic burns.
- If known, note the exact product packaging, quantity consumed, and time of ingestion.`;
    } else if (lower.includes('scratch') || lower.includes('itch') || lower.includes('flea') || lower.includes('skin')) {
      reply = `Hi! Scratching and itching in ${petContext?.name || 'your pet'} (${petContext?.breed || 'pet'}) are commonly associated with:

1. **Flea Allergy Dermatitis (FAD)**: A single flea bite can cause intense, persistent pruritus around the tail-base and belly.
2. **Environmental Allergies (Atopy)**: Reaction to grasses, pollens, or dust mites.
3. **Secondary Bacterial or Yeast Infections**: Broken skin barrier from scratching frequently attracts Malassezia yeast.

**Safe Home Steps**:
- Wipe paws and underbelly with a clean damp cloth after walks.
- Consider a soothing lukewarm bath with veterinary colloidal oatmeal shampoo.
- Prevent continuous licking with a soft protective collar.

*Disclaimer: If the skin has red weeping hot spots, hair loss, or bleeding, please have a licensed veterinarian evaluate ${petContext?.name || 'your pet'} for targeted cytology and relief.*`;
    } else if (lower.includes('vomit') || lower.includes('throwing up')) {
      reply = `I understand how stressful vomiting is with ${petContext?.name || 'your pet'}.

**Key Observations**:
- **Single episode vs Repeated**: A single episode of vomiting can be simple dietary indiscretion (eating grass, fast eating). Multiple episodes within hours require veterinary assessment.
- **Red Flags**: Blood in vomit (coffee-ground appearance), unproductive retching, abdominal bloating, or lethargy indicate an immediate emergency.

**General Home Care (for mild, single episodes)**:
- Offer small sips of fresh water to prevent dehydration.
- Avoid rich foods for 12 hours, followed by a bland diet (boiled chicken breast and plain white rice) only if vomiting has completely stopped.

*Please contact your veterinarian if vomiting persists or is accompanied by refusal to drink.*`;
    } else if (lower.includes('vaccin') || lower.includes('shot')) {
      reply = `Keeping ${petContext?.name || 'your pet'}’s inoculations up to date is essential for preventing fatal viral pathogens!

- Core vaccines for dogs include **Rabies**, **DHPP** (Distemper, Hepatitis, Parvovirus, Parainfluenza), and lifestyle vaccines like **Bordetella** and **Leptospirosis**.
- For cats, core protection includes **Rabies** and **FVRCP** (Feline viral rhinotracheitis, calicivirus, and panleukopenia).
- You can inspect ${petContext?.name || 'your pet'}’s live immunization status in the **Vaccinations** tab on your dashboard.

*Always confirm booster timings with your primary veterinary clinic!*`;
    } else {
      reply = `Hello! I'm **PetCare AI 🐾**.

Regarding your inquiry about **${petContext?.name || 'your companion'}** (${petContext?.species || 'pet'}, ${petContext?.breed || ''}):

- **General Guidance**: Maintaining steady nutrition routines, daily physical stimulation, and preventive care is the cornerstone of long-term health.
- **Monitoring Advice**: Pay close attention to changes in appetite, hydration, and energy levels. If you notice persistent deviation lasting more than 24 hours, consulting a licensed veterinarian is always the safest course of action.

*Remember: This information is for educational wellness purposes and does not constitute a veterinary medical diagnosis.*`;
    }

    return NextResponse.json({ reply });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Failed to process AI chat request' },
      { status: 500 }
    );
  }
}
