import express, { Express, Request, Response } from "express";
import cors from "cors";

import { getNote } from "./db/queries";
import {
  getTranslation,
  saveTranslation,
  getSummaryRecord,
  saveSummary,
} from "./db/queries";
import {
  TransaltionRequestPayload,
  TranslatonRequestPayloadSchema,
} from "./domain/TranslationRequestPayload";
import {
  SummarisationRequestPayload,
  SummarisationRequestPayloadSchema,
} from "./domain/SummarisationRequestPayload";
import {
  getHfSummarisation,
  getHfTranslation,
} from "./third-party/huggingface";

const app: Express = express();
const port: number = 3001;

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  res.redirect("/health");
});

app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "OK",
    message: "Notes API Server up and running",
    timestamp: new Date().toISOString(),
  });
});

app.post("/api/translate", async (req: Request, res: Response) => {
  const validationResult = TranslatonRequestPayloadSchema.safeParse(req.body);

  if (!validationResult.success) {
    console.error(validationResult.error);

    res.status(500).json({
      error: true,
      message: "The request you sent is invalid",
    });
  }

  const parsedPayload = {
    ...(validationResult.data as TransaltionRequestPayload),
  };

  // Fetch the note from database
  try {
    const note = await getNote(parsedPayload.noteId);

    if (!note || !note.content) {
      res.status(500).json({
        error: true,
        message: "No note is found with the given information",
      });
    }

    /**
     *  Do translation on the note content
     *  Save the result to the database for the first time,
     *  if existing records is found matching the noteId and languageCode,
     *  then just return it directly from the database
     **/

    /**
     * *******************************************
     * Lookup existing translation matching the note and languageCode
     */
    const existing = await getTranslation(
      parsedPayload.noteId,
      parsedPayload.targetLanguageCode,
    );
    if (existing && existing.translatedText) {
      console.log("Translation found. Returning existing translation");
      return res.json({
        status: "OK",
        timestamp: new Date().toISOString(),
        payload: {
          ...parsedPayload,
          originalLanguage: note?.languageCode,
          translatedText: existing.translatedText,
          generatedAt: new Date(existing.createdAt).toUTCString(),
        },
      });
    }

    /**
     * *******************************************
     * calling huggingface
     */
    console.log("Looking up models running on huggingface for the first time");

    const result: any = await getHfTranslation(
      note!.languageCode,
      parsedPayload.targetLanguageCode,
      note!.content!,
    );
    console.log("Result from huggingface", result);

    const translationText = `[Mock ${parsedPayload.targetLanguageCode}] ${result[0].translation_text}`;

    // Save translation
    await saveTranslation(
      parsedPayload.noteId,
      parsedPayload.targetLanguageCode,
      translationText,
    );

    res.json({
      status: "OK",
      timestamp: new Date().toISOString(),
      payload: {
        ...parsedPayload,
        originalLanguage: note?.languageCode,
        translatedText: translationText,
        generatedAt: new Date().toUTCString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: true,
      message: "No note is found with the given information",
    });
  }
});

app.post("/api/summarise", async (req: Request, res: Response) => {
  const validationResult = SummarisationRequestPayloadSchema.safeParse(
    req.body,
  );

  if (!validationResult.success) {
    console.error(validationResult.error);

    res.status(500).json({
      error: true,
      message: "The request you sent is invalid",
    });
  }

  const parsedPayload = {
    ...(validationResult.data as SummarisationRequestPayload),
  };

  // Fetch the note from database
  try {
    const note = await getNote(parsedPayload.noteId);

    if (!note) {
      res.status(500).json({
        error: true,
        message: "No note is found with the given information",
      });
    }

    /**
     *  Do summarisation on the note content
     *  Save the result to the database for the first time,
     *  if existing records is found matching the noteId and languageCode,
     *  then just return it directly from the database
     **/

    /**
     * *******************************************
     * Lookup existing summary matching the note
     */
    const existingSummary = await getSummaryRecord(parsedPayload.noteId);
    if (existingSummary && existingSummary.summary) {
      console.log("Summary found. Returning existing summarisation");
      return res.json({
        status: "OK",
        timestamp: new Date().toISOString(),
        payload: {
          ...parsedPayload,
          summary: existingSummary.summary,
          generatedAt: new Date(existingSummary.createdAt).toUTCString(),
        },
      });
    }

    console.log(
      "Looking up summarisation model on huggingface for the first time",
    );

    const result: any = await getHfSummarisation(note!.content);

    const summaryText = result[0].summary_text;

    // Save summary
    await saveSummary(parsedPayload.noteId, summaryText);

    res.json({
      status: "OK",
      timestamp: new Date().toISOString(),
      payload: {
        ...parsedPayload,
        summary: summaryText,
        generatedAt: new Date().toUTCString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: true,
      message: "No note is found with the given information",
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
