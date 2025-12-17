import { Lesson, Difficulty, Category } from './types.ts';

export const MOCK_LESSONS: Lesson[] = [
  {
    id: '1',
    title: 'Greeting People Correctly',
    description: 'Learn the difference between formal and informal greetings.',
    content: `
      <h3>Introduction</h3>
      <p>Greetings are the first step in any conversation. In English, context matters!</p>
      
      <h4>Formal Greetings</h4>
      <p>Use these with your boss, strangers, or older people:</p>
      <ul class="list-disc pl-5 my-2">
        <li>"Good morning" (Before 12 PM)</li>
        <li>"Good afternoon" (12 PM - 5 PM)</li>
        <li>"How do you do?" (Very formal)</li>
      </ul>

      <h4>Informal Greetings</h4>
      <p>Use these with friends and family:</p>
      <ul class="list-disc pl-5 my-2">
        <li>"Hi" or "Hey"</li>
        <li>"What's up?"</li>
        <li>"How's it going?"</li>
      </ul>
    `,
    difficulty: Difficulty.BEGINNER,
    category: Category.DAILY_LIFE,
    estimatedMinutes: 5,
    points: 10
  },
  {
    id: '2',
    title: 'Ordering Coffee like a Pro',
    description: 'Master the vocabulary needed for your morning caffeine fix.',
    content: `
      <h3>At the Coffee Shop</h3>
      <p>Baristas appreciate clear orders. Here is a structure you can use:</p>
      <p class="bg-indigo-50 p-3 rounded-lg border border-indigo-100 font-mono text-indigo-700 my-2">
        "Can I have a [Size] [Type of Drink] with [Milk preference], please?"
      </p>
      
      <h4>Vocabulary</h4>
      <ul class="grid grid-cols-2 gap-2 my-2">
        <li class="bg-white p-2 rounded shadow-sm">Latte</li>
        <li class="bg-white p-2 rounded shadow-sm">Cappuccino</li>
        <li class="bg-white p-2 rounded shadow-sm">Oat Milk</li>
        <li class="bg-white p-2 rounded shadow-sm">Extra Shot</li>
      </ul>
    `,
    difficulty: Difficulty.BEGINNER,
    category: Category.DAILY_LIFE,
    estimatedMinutes: 8,
    points: 15
  },
  {
    id: '3',
    title: 'Business Email Etiquette',
    description: 'How to write professional emails that get results.',
    content: `
      <h3>The Subject Line</h3>
      <p>Keep it short and descriptive. Example: <em>"Meeting Request: Q4 Strategy"</em></p>

      <h3>Opening</h3>
      <p>Start professionally: "Dear Mr. Smith," or "Hi Team,"</p>

      <h3>Closing</h3>
      <p>Common sign-offs:</p>
      <ul class="list-disc pl-5">
        <li>"Best regards,"</li>
        <li>"Sincerely,"</li>
        <li>"Looking forward to hearing from you,"</li>
      </ul>
    `,
    difficulty: Difficulty.INTERMEDIATE,
    category: Category.BUSINESS,
    estimatedMinutes: 12,
    points: 25
  },
  {
    id: '4',
    title: 'Advanced Phrasal Verbs',
    description: 'Understand native speakers better by mastering phrasal verbs.',
    content: `
      <h3>What are Phrasal Verbs?</h3>
      <p>A verb + a preposition that changes the meaning completely.</p>
      
      <h4>Examples to Study:</h4>
      <div class="space-y-3 mt-3">
        <div class="p-3 bg-orange-50 rounded-lg border border-orange-100">
            <strong>Run into</strong>: To meet someone unexpectedly.<br/>
            <em>"I ran into my old teacher at the supermarket."</em>
        </div>
        <div class="p-3 bg-blue-50 rounded-lg border border-blue-100">
            <strong>Call off</strong>: To cancel.<br/>
            <em>"They had to call off the meeting due to the storm."</em>
        </div>
      </div>
    `,
    difficulty: Difficulty.ADVANCED,
    category: Category.ACADEMIC,
    estimatedMinutes: 15,
    points: 40
  },
   {
    id: '5',
    title: 'Job Interview Preparation',
    description: 'Key vocabulary and phrases to ace your next interview.',
    content: `
      <h3>Describing Your Strengths</h3>
      <p>Don't just say "I am hard working". Use power verbs:</p>
      <ul class="list-disc pl-5">
        <li>Spearheaded</li>
        <li>Orchestrated</li>
        <li>Implemented</li>
      </ul>
      
      <h3>Handling Weaknesses</h3>
      <p>Frame them as areas for growth. "I sometimes focus too much on details, but I am using time-blocking to manage this."</p>
    `,
    difficulty: Difficulty.INTERMEDIATE,
    category: Category.BUSINESS,
    estimatedMinutes: 20,
    points: 30
  }
];