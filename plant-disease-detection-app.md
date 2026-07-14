# Plant Disease Detection Web App

## Project Overview

Build a farmer-friendly web application that analyzes crop leaf images, identifies likely plant diseases, suggests practical treatment, and provides useful farming tips. The app must translate the diagnosis summary into the farmer's selected language and read it aloud.

## Target Users

- Farmers who need quick guidance after noticing unusual symptoms on crop leaves
- Agricultural field workers assisting farmers in rural areas
- Users who may prefer listening to results instead of reading them

## Supported Languages

- English
- Hindi (`hi-IN`)
- Kannada (`kn-IN`)
- Telugu (`te-IN`)

All important diagnosis content must be available in the selected language. Voice output must use the best matching voice provided by the user's browser or device.

## Core User Flow

1. The farmer selects a language.
2. The farmer uploads or captures a clear photo of an affected crop leaf.
3. The app validates the image and displays a preview.
4. The farmer selects **Analyze leaf**.
5. The disease detection service returns the likely crop, disease, confidence score, symptoms, and severity.
6. The app displays a concise diagnosis and recommended treatment.
7. The app displays prevention and crop-care tips.
8. The farmer selects the speaker button to hear the disease summary and treatment in the selected language.
9. The farmer can pause, replay, change language, or analyze another image.

## Functional Requirements

### Image Input

- Accept JPEG, PNG, and WebP images.
- Support camera capture on compatible mobile devices.
- Reject invalid files and images larger than the configured size limit.
- Show an image preview before analysis.
- Provide replace and remove image controls.
- Advise users to photograph one leaf in natural light against a simple background.

### Disease Detection

- Send the uploaded image to a trained plant-disease model or prediction API.
- Return the most likely disease and confidence score.
- Return an "uncertain" result when confidence is below the configured threshold.
- Avoid presenting uncertain results as confirmed diagnoses.
- Include a healthy-leaf result when no disease is detected.
- Keep the detection service separate from the user interface so the model can be replaced without redesigning the app.

### Diagnosis Result

Display:

- Crop name
- Likely disease name
- Confidence score
- Severity level
- Short disease summary
- Visible symptoms commonly associated with the disease
- Immediate actions
- Recommended treatment
- Prevention tips
- A note to consult a local agricultural expert before applying pesticides

### Treatment Guidance

Treatment suggestions should be practical and structured in order:

1. Remove or isolate severely affected leaves when appropriate.
2. Recommend crop-management actions such as spacing, irrigation changes, sanitation, or soil care.
3. Suggest biological or low-risk treatment options where supported.
4. Mention chemical treatment only when appropriate, without inventing dosage instructions.
5. Tell the farmer to follow the product label and local agricultural guidance.

The application must not claim that a prediction is a guaranteed diagnosis or replace professional agricultural advice.

### Farmer Tips

Provide useful, short tips related to:

- Correct watering practices
- Field sanitation
- Crop rotation
- Disease-resistant varieties
- Early symptom monitoring
- Safe pesticide use
- Weather-related disease risk
- When to contact a local agricultural officer

### Language Selection

- Provide English, Hindi, Kannada, and Telugu options.
- Preserve the selected language while the user remains in the app.
- Translate result labels, disease summaries, treatment steps, tips, errors, and voice content.
- Use native scripts for Hindi, Kannada, and Telugu.

### Voice Output

- Use the browser Web Speech API (`speechSynthesis`) for text-to-speech.
- Select a voice matching `en-IN`, `hi-IN`, `kn-IN`, or `te-IN` where available.
- Provide play, pause/resume, stop, and replay controls.
- Read a concise summary containing the crop, likely disease, confidence, immediate action, treatment, and one prevention tip.
- Stop current speech before starting a new result or switching languages.
- Display a clear message when the browser or device does not provide speech output for the selected language.

## Main Screens and States

### Ready State

- App name and language selector
- Large image upload/camera area
- Simple photo-quality guidance
- Analyze button disabled until a valid image is selected

### Analyzing State

- Leaf preview remains visible
- Progress indicator and short status message
- Upload and analyze controls temporarily disabled

### Result State

- Leaf preview and likely diagnosis
- Confidence and severity indicators
- Treatment steps
- Prevention tips
- Prominent voice playback controls
- Analyze another image action

### Uncertain State

- Explain that the image could not be classified confidently
- Recommend taking another well-lit photo
- Encourage consultation with a local agricultural expert if symptoms continue

### Error State

- Explain the problem in the selected language
- Preserve the selected image where possible
- Provide a clear retry action

## Suggested Technical Architecture

- Frontend: React with Vite
- Styling: responsive CSS with accessible design tokens
- Icons: Lucide React
- Image handling: browser file input and object URLs
- Voice output: Web Speech API
- Translation content: typed local language dictionaries, with backend translation optional for dynamic model results
- Detection integration: isolated `diseaseService` module calling a trained model/API
- Optional backend: Node.js or Python service for model inference, image validation, rate limiting, and secure API access

## Suggested Detection Response

```json
{
  "crop": "Tomato",
  "diseaseId": "tomato_late_blight",
  "diseaseName": "Late blight",
  "confidence": 0.93,
  "severity": "moderate",
  "symptoms": [
    "Dark water-soaked patches on leaves",
    "Pale growth on the underside in humid weather"
  ],
  "treatmentIds": [
    "remove_affected_leaves",
    "avoid_overhead_watering",
    "consult_for_fungicide"
  ],
  "tipIds": [
    "improve_airflow",
    "sanitize_tools",
    "monitor_after_rain"
  ]
}
```

Use stable identifiers from the detection service and map them to reviewed translations. Avoid relying on automatic translation for safety-sensitive pesticide instructions.

## Accessibility and Mobile Requirements

- Design mobile-first for use in fields.
- Use large touch targets and high text contrast.
- Do not rely on color alone to communicate severity or status.
- Provide visible keyboard focus states.
- Add descriptive labels for image and voice controls.
- Keep result text readable at common mobile widths.
- Respect reduced-motion preferences.

## Privacy and Safety

- Explain whether uploaded images are stored or deleted after analysis.
- Do not collect location or personal information unless necessary and consented to.
- Remove image metadata on the server when images are stored.
- Do not state that the result is certain when model confidence is low.
- Clearly separate general crop-care guidance from regulated pesticide advice.
- Recommend local expert confirmation before chemical treatment.

## Acceptance Criteria

- A user can upload or capture a leaf image and request analysis.
- A valid prediction displays disease, confidence, symptoms, treatment, and tips.
- English, Hindi, Kannada, and Telugu can be selected.
- The diagnosis summary is displayed and spoken in the selected language.
- Voice playback can be stopped and replayed.
- The layout works on mobile and desktop without clipped content.
- Loading, uncertain, invalid-image, unsupported-voice, and service-error states are handled.
- The UI clearly describes the result as a likely diagnosis rather than a guarantee.
- A real trained model/API can replace a demo classifier through the isolated detection service.

## Important Implementation Note

A production-quality disease detector requires a trained crop-disease model or a trusted agricultural prediction API. A visual-only prototype can demonstrate upload, translated results, treatment guidance, and voice output, but it must be labeled as a demo and must not claim that simulated results came from actual image analysis.
