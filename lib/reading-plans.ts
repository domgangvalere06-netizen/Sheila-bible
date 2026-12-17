export interface ReadingPlanDay {
  day: number;
  title: string;
  reference: string;
  reflection: string;
}

export interface ReadingPlan {
  id: string;
  title: string;
  duration: number;
  description: string;
  days: ReadingPlanDay[];
}

const day = (number: number, title: string, reference: string, reflection: string): ReadingPlanDay => ({
  day: number, title, reference, reflection,
});

export const READING_PLANS: ReadingPlan[] = [
  {
    id: "prayer-7",
    title: "7 Days of Prayer",
    duration: 7,
    description: "Build a simple rhythm of talking with God and listening to His Word.",
    days: [
      day(1, "Come to God honestly", "Psalm 62:5–8", "Bring your thoughts and feelings to God."),
      day(2, "Learn to pray", "Matthew 6:5–13", "Notice the priorities in the prayer Jesus taught."),
      day(3, "Ask with trust", "Philippians 4:6–7", "Turn one worry into a specific prayer."),
      day(4, "Pray for wisdom", "James 1:5–8", "Ask God for wisdom about one decision."),
      day(5, "Pray for others", "1 Timothy 2:1–4", "Pray for someone who needs encouragement."),
      day(6, "Keep praying", "Luke 18:1–8", "Reflect on persistence in prayer."),
      day(7, "Give thanks", "1 Thessalonians 5:16–18", "Write down three things you are thankful for."),
    ],
  },
  {
    id: "gospel-30",
    title: "30 Days in the Gospels",
    duration: 30,
    description: "Walk through key moments in the life, teaching, death and resurrection of Jesus.",
    days: [
      day(1, "The Word became flesh", "John 1:1–18", "What does this passage reveal about Jesus?"),
      day(2, "A new beginning", "Mark 1:1–20", "What is Jesus calling people to do?"),
      day(3, "A new way to live", "Matthew 5:1–20", "Choose one teaching to practise today."),
      day(4, "Love your enemies", "Matthew 5:21–48", "Where can you respond with grace?"),
      day(5, "Prayer and trust", "Matthew 6:5–34", "What worry can you surrender?"),
      day(6, "Build on the rock", "Matthew 7:1–29", "What does putting Jesus' words into practice mean?"),
      day(7, "Jesus brings healing", "Mark 2:1–17", "Who needs compassion rather than judgement?"),
      day(8, "The parable of the sower", "Mark 4:1–20", "What helps God's Word take root in you?"),
      day(9, "Peace in the storm", "Mark 4:35–41", "What storm do you need to bring to Jesus?"),
      day(10, "Who do you say I am?", "Mark 8:27–38", "Reflect on your understanding of Jesus."),
      day(11, "The good Samaritan", "Luke 10:25–37", "Who is your neighbour today?"),
      day(12, "Learning to listen", "Luke 10:38–42", "Make space to listen to Jesus."),
      day(13, "The lost son", "Luke 15:11–32", "What does this story teach about God's welcome?"),
      day(14, "The lost sheep", "Luke 15:1–10", "How does God value people who feel lost?"),
      day(15, "The rich fool", "Luke 12:13–34", "What are you storing up your life around?"),
      day(16, "The narrow door", "Luke 13:22–30", "What does a faithful response look like?"),
      day(17, "The living water", "John 4:1–26", "What thirst are you bringing to Jesus?"),
      day(18, "A new birth", "John 3:1–21", "What does Jesus say about new life?"),
      day(19, "The bread of life", "John 6:25–40", "What does it mean to come to Jesus?"),
      day(20, "The good shepherd", "John 10:1–18", "How does Jesus care for His people?"),
      day(21, "The way, the truth and the life", "John 14:1–14", "What promise of Jesus encourages you?"),
      day(22, "The vine and the branches", "John 15:1–17", "What helps you remain in Christ?"),
      day(23, "Jesus washes feet", "John 13:1–17", "How can you serve someone humbly?"),
      day(24, "A prayer for His people", "John 17:1–26", "What do you notice in Jesus' prayer?"),
      day(25, "The cross", "Luke 23:26–49", "Reflect quietly on the love shown at the cross."),
      day(26, "The burial", "John 19:38–42", "Reflect on the faithfulness of those who cared for Jesus."),
      day(27, "The resurrection", "John 20:1–18", "What does the resurrection mean for your hope?"),
      day(28, "The risen Jesus", "Luke 24:13–35", "Where do you need your understanding opened?"),
      day(29, "The great commission", "Matthew 28:16–20", "Who can you encourage with the good news?"),
      day(30, "Sent with purpose", "John 21:15–19", "What might following Jesus look like this week?"),
    ],
  },
  {
    id: "growth-21",
    title: "21 Days of Spiritual Growth",
    duration: 21,
    description: "Explore habits of faith: Scripture, character, relationships, service and hope.",
    days: [
      day(1, "Begin with God", "Psalm 1:1–6", "What shapes the direction of your life?"),
      day(2, "Renew your mind", "Romans 12:1–2", "Name one thought pattern you want God to renew."),
      day(3, "Ask for wisdom", "Proverbs 3:1–8", "Where do you need to trust God more deeply?"),
      day(4, "Live by the Word", "James 1:19–27", "Put one thing you read into action."),
      day(5, "Grow in love", "1 Corinthians 13:1–13", "Choose one practical way to love someone."),
      day(6, "Practise forgiveness", "Colossians 3:12–17", "What step towards forgiveness is possible today?"),
      day(7, "Rest in God", "Matthew 11:25–30", "Bring one burden to Jesus."),
      day(8, "Walk by faith", "Hebrews 11:1–16", "What does trusting God look like in your situation?"),
      day(9, "Choose courage", "Joshua 1:1–9", "Where do you need courage to obey?"),
      day(10, "Grow through trials", "James 1:2–18", "What can perseverance develop in you?"),
      day(11, "Guard your words", "Ephesians 4:25–32", "How can your words build someone up?"),
      day(12, "Choose humility", "Philippians 2:1–11", "How can you put another person first?"),
      day(13, "Live generously", "2 Corinthians 9:6–11", "What can you give freely today?"),
      day(14, "Serve faithfully", "1 Peter 4:7–11", "What gift can you use to serve others?"),
      day(15, "Stand firm", "Ephesians 6:10–18", "Which part of God's armour do you need to remember?"),
      day(16, "Keep your hope", "Romans 8:18–39", "What truth gives you hope in difficulty?"),
      day(17, "Bear good fruit", "Galatians 5:16–26", "Which fruit of the Spirit do you want to practise?"),
      day(18, "Build healthy community", "Hebrews 10:19–25", "Who can you encourage this week?"),
      day(19, "Be a light", "Matthew 5:13–16", "How can your actions point others towards God?"),
      day(20, "Run with endurance", "Hebrews 12:1–3", "What do you need to lay aside to keep going?"),
      day(21, "Continue growing", "2 Peter 1:3–11", "Choose one habit to continue beyond these 21 days."),
    ],
  },
];
