const {
  BedrockRuntimeClient,
  InvokeModelCommand,
  InvokeModelWithResponseStreamCommand,
} = require("@aws-sdk/client-bedrock-runtime");

class BedrockService {
  constructor() {
    this.client = new BedrockRuntimeClient({
      region: process.env.AWS_REGION || "us-east-1",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        ...(process.env.AWS_SESSION_TOKEN && {
          sessionToken: process.env.AWS_SESSION_TOKEN,
        }),
      },
    });

    // Amazon Nova model IDs
    this.models = {
      novaLite: "amazon.nova-lite-v1:0",    // Fast, cost-effective multimodal
      novaPro: "amazon.nova-pro-v1:0",       // Advanced reasoning + multimodal
      novaMicro: "amazon.nova-micro-v1:0",   // Text-only, fastest
    };
  }

  /**
   * Analyze a traffic image using Amazon Nova Pro (multimodal)
   * @param {string} base64Image - Base64 encoded image
   * @param {string} mimeType - Image MIME type (image/jpeg, image/png, etc.)
   * @param {string} systemPrompt - System instructions
   * @param {string} userPrompt - User analysis request
   * @returns {Promise<Object>} Parsed analysis response
   */
  async analyzeTrafficImage(base64Image, mimeType, systemPrompt, userPrompt) {
    const modelId = this.models.novaPro;

    const requestBody = {
      schemaVersion: "messages-v1",
      system: [{ text: systemPrompt }],
      messages: [
        {
          role: "user",
          content: [
            {
              image: {
                format: this._getImageFormat(mimeType),
                source: {
                  bytes: base64Image,
                },
              },
            },
            {
              text: userPrompt,
            },
          ],
        },
      ],
      inferenceConfig: {
        maxTokens: 2048,
        temperature: 0.3,
        topP: 0.9,
      },
    };

    const command = new InvokeModelCommand({
      modelId,
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify(requestBody),
    });

    try {
      const response = await this.client.send(command);
      const responseBody = JSON.parse(new TextDecoder().decode(response.body));
      return this._extractTextContent(responseBody);
    } catch (error) {
      console.error("Bedrock API Error:", error);
      throw this._handleBedrockError(error);
    }
  }

  /**
   * Generate traffic optimization strategy (text-only, uses Nova Micro for speed)
   * @param {string} context - Traffic analysis context
   * @param {string} question - User's strategy question
   * @returns {Promise<string>} Strategy text
   */
  async generateTrafficStrategy(context, question) {
    const modelId = this.models.novaMicro;

    const systemPrompt = `You are an expert urban traffic management consultant with 20+ years of experience in smart city infrastructure. 
Provide actionable, data-driven traffic optimization strategies based on analysis results.
Always structure responses with clear priorities, timelines, and measurable outcomes.`;

    const requestBody = {
      schemaVersion: "messages-v1",
      system: [{ text: systemPrompt }],
      messages: [
        {
          role: "user",
          content: [
            {
              text: `Traffic Analysis Context:\n${context}\n\nQuestion: ${question}`,
            },
          ],
        },
      ],
      inferenceConfig: {
        maxNewTokens: 1500,
        temperature: 0.5,
        topP: 0.9,
      },
    };

    const command = new InvokeModelCommand({
      modelId,
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify(requestBody),
    });

    try {
      const response = await this.client.send(command);
      const responseBody = JSON.parse(new TextDecoder().decode(response.body));
      return this._extractTextContent(responseBody);
    } catch (error) {
      console.error("Bedrock Strategy Generation Error:", error);
      throw this._handleBedrockError(error);
    }
  }

  /**
   * Stream traffic strategy response for real-time UX
   */
  async *streamTrafficStrategy(context, question) {
    const modelId = this.models.novaMicro;

    const requestBody = {
      schemaVersion: "messages-v1",
      system: [
        {
          text: "You are an expert urban traffic management consultant. Provide clear, actionable strategies.",
        },
      ],
      messages: [
        {
          role: "user",
          content: [
            {
              text: `Context: ${context}\n\nQuestion: ${question}`,
            },
          ],
        },
      ],
      inferenceConfig: { maxNewTokens: 1500, temperature: 0.5 },
    };

    const command = new InvokeModelWithResponseStreamCommand({
      modelId,
      contentType: "application/json",
      accept: "application/json",
      body: JSON.stringify(requestBody),
    });

    const response = await this.client.send(command);

    for await (const event of response.body) {
      if (event.chunk?.bytes) {
        const chunk = JSON.parse(new TextDecoder().decode(event.chunk.bytes));
        if (chunk.contentBlockDelta?.delta?.text) {
          yield chunk.contentBlockDelta.delta.text;
        }
      }
    }
  }

  _getImageFormat(mimeType) {
    const formats = {
      "image/jpeg": "jpeg",
      "image/jpg": "jpeg",
      "image/png": "png",
      "image/gif": "gif",
      "image/webp": "webp",
    };
    return formats[mimeType] || "jpeg";
  }

  _extractTextContent(responseBody) {
    if (responseBody.output?.message?.content) {
      return responseBody.output.message.content
        .filter((block) => block.text)
        .map((block) => block.text)
        .join("");
    }
    throw new Error("Unexpected response structure from Bedrock");
  }

  _handleBedrockError(error) {
    if (error.name === "AccessDeniedException") {
      return new Error(
        "AWS credentials invalid or model access not enabled. Please check your Bedrock model access."
      );
    }
    if (error.name === "ThrottlingException") {
      return new Error(
        "Rate limit exceeded. Please wait a moment and try again."
      );
    }
    if (error.name === "ValidationException") {
      return new Error(`Invalid request: ${error.message}`);
    }
    return error;
  }
}

module.exports = new BedrockService();
