/**
 * AI Service
 * 
 * This service uses Anthropic's Claude API to automatically categorize assets
 * based on their names using AI.
 */

const axios = require('axios');

class AIService {
  /**
   * Auto-categorize asset based on its name using Claude API
   * @param {string} assetName - Name of the asset
   * @returns {Promise<string>} Suggested category
   */
  async autoCategorizeAsset(assetName) {
    try {
      // Call Claude API for categorization
      const response = await axios.post(
        'https://api.anthropic.com/v1/messages',
        {
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `วิเคราะห์ชื่อครุภัณฑ์ต่อไปนี้และเลือกหมวดหมู่ที่เหมาะสมที่สุด:

ชื่อครุภัณฑ์: "${assetName}"

เลือกจาก:
- Computer (คอมพิวเตอร์, โน้ตบุ๊ก, เครื่องพิมพ์, สแกนเนอร์)
- Office Furniture (เฟอร์นิเจอร์สำนักงาน, โต๊ะ, เก้าอี้, ตู้)
- Vehicle (ยานพาหนะ, รถยนต์, รถจักรยานยนต์)
- Medical Equipment (อุปกรณ์ทางการแพทย์)
- Electronics (อิเล็กทรอนิกส์, TV, โปรเจคเตอร์, กล้อง)
- Tools (เครื่องมือ, อุปกรณ์งานช่าง)
- Other (อื่นๆ)

ตอบเฉพาะชื่อหมวดหมู่เท่านั้น ไม่ต้องอธิบาย`,
            },
          ],
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.ANTHROPIC_API_KEY || '',
            'anthropic-version': '2023-06-01',
          },
        }
      );

      // Extract category from response
      const category = response.data.content[0].text.trim();
      return category;
    } catch (error) {
      console.error('AI categorization error:', error.message);
      // Fallback to simple keyword matching if API fails
      return this.fallbackCategorization(assetName);
    }
  }

  /**
   * Fallback categorization using keyword matching
   * Used when AI API is unavailable
   */
  fallbackCategorization(assetName) {
    const nameLower = assetName.toLowerCase();

    // Computer keywords
    if (
      nameLower.includes('notebook') ||
      nameLower.includes('laptop') ||
      nameLower.includes('computer') ||
      nameLower.includes('คอมพิวเตอร์') ||
      nameLower.includes('โน้ตบุ๊ก') ||
      nameLower.includes('เครื่องพิมพ์') ||
      nameLower.includes('printer') ||
      nameLower.includes('scanner')
    ) {
      return 'Computer';
    }

    // Furniture keywords
    if (
      nameLower.includes('chair') ||
      nameLower.includes('table') ||
      nameLower.includes('desk') ||
      nameLower.includes('cabinet') ||
      nameLower.includes('เก้าอี้') ||
      nameLower.includes('โต๊ะ') ||
      nameLower.includes('ตู้')
    ) {
      return 'Office Furniture';
    }

    // Vehicle keywords
    if (
      nameLower.includes('car') ||
      nameLower.includes('vehicle') ||
      nameLower.includes('motorcycle') ||
      nameLower.includes('รถ') ||
      nameLower.includes('ยานพาหนะ')
    ) {
      return 'Vehicle';
    }

    // Electronics keywords
    if (
      nameLower.includes('tv') ||
      nameLower.includes('television') ||
      nameLower.includes('projector') ||
      nameLower.includes('camera') ||
      nameLower.includes('โทรทัศน์') ||
      nameLower.includes('โปรเจคเตอร์') ||
      nameLower.includes('กล้อง')
    ) {
      return 'Electronics';
    }

    // Default
    return 'Other';
  }
}

// Export singleton instance
module.exports = new AIService();
