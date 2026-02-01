import {onObjectFinalized} from "firebase-functions/v2/storage";
import {defineSecret} from "firebase-functions/params";
import * as admin from "firebase-admin";
import vision from "@google-cloud/vision";
import {GoogleGenerativeAI} from "@google/generative-ai";

admin.initializeApp();
const GEMINI_API_KEY = defineSecret("GEMINI_API_KEY");
const visionClient = new vision.ImageAnnotatorClient();

export const analyzeImagePro = onObjectFinalized({
  secrets: [GEMINI_API_KEY],
  memory: "1GiB",
}, async (event) => {
  const {bucket, name: filePath, contentType} = event.data;
  if (!contentType?.startsWith("image/")) return;

  const gcsUri = `gs://${bucket}/${filePath}`;

  // 1. FULL FACE DETECTION (No cut corners)
  const [visionResult] = await visionClient.faceDetection(gcsUri);
  const faces = visionResult.faceAnnotations || [];

  // 2. AI ANALYSIS (Gemini 2.5 Flash-Lite)
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY.value());
  const model = genAI.getGenerativeModel({model: "gemini-2.5-flash-lite"});

  const imagePart = {
    fileData: {
      mimeType: contentType,
      fileUri: gcsUri,
    },
  };
  const prompt = "Describe this image in detail.";
  const geminiResult = await model.generateContent([prompt, imagePart]);
  const description = geminiResult.response.text();

  // 3. SAVE EVERYTHING
  await admin.firestore().collection("photos")
    .doc(filePath.replace(/\//g, "_")).set({
      filePath,
      faceCount: faces.length,
      faceDetails: faces.map((f) => ({
        confidence: f.detectionConfidence,
        joy: f.joyLikelihood,
        landmarks: f.landmarks,
      })),
      description,
      processedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

  console.log(`CloudFace: Detected ${faces.length} faces` +
    ` and described ${filePath}`);
});
