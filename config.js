/**
 * Global Configuration for WhatsApp MD Bot
 */

module.exports = {
    // Bot Owner Configuration
    ownerNumber: ['917034898741','917034898741'], // Add your number without + or spaces (e.g., 919876543210)
    ownerName: ['Kuttu Bot MD', 'Goutham Josh'], // Owner names corresponding to ownerNumber array
    
    // Bot Configuration
    botName: 'Kuttu Bot MD',
    prefix: '.',
    sessionName: 'session',
    // MongoDB (optional). Same URI on every host (Koyeb, Render, ...) = shared blocked groups, settings, mods, warnings, users.
    mongoUri: process.env.MONGODB_URI || '',
    mongoDbName: process.env.MONGODB_DB || 'kuttubot',
    sessionID: process.env.SESSION_ID || 'KuttuBotMD!H4sIAAAAAAAAA5VU2ZKiShD9l3rFGBYVxYiOuICgCCoti9o35qGEYpHVoth6wn+fwJ7unoc7E33fas08ec7J/AHyIq6Qjnqw+AFKHDeQoGFJ+hKBBZDqIEAYjIAPCQQLYG2kiSxYFJrWRkILvXS7mrMzQnEenKVbpCYc7ChJSKu19wTuI1DWlzT2/hKwoS+2Zofts3ruD3pEV4cDfaGF8kD12sXBp0h1razZRmyYPIH7EBHGOM5DpYxQhjBMddSbMMZfg5/o043Uui9lxflmcuR1eSNJiOstU7lQ2yUeG/uNPovSLD1/Db6cXWdH6ugeXwX9oI6bALenhPLKTWEY4WHH0GrrbF8F6+yGb/CrOMyRr/koJzHpv8x7Ihq3FdNq/SlxDe505iIqCy2hyB1mu4wkU9u8TLu13TmnLwIPpyLrnYX8OSpscf9CuWrDx+eZ68PTPjZnh+la0Skj9nJ28jtwE797Jfk/vLfa8STl0n4TOBl9CSuKNpNAOBokyHbO2NFFL3M2gmRPVvOvwU8prtnT8PosqER4tVWqm+i+l/rziS4m5l7aR2PrqOu4t6pP+JDU+G8o1dxrT1pzoY/JWl4ignMXG7QXGlbHlztHZ9TpxQjps5zUTC+Ps7FlhITiLbMTxuPpymAYtGSKpblJiegV/dXhIRs/Pz0qSlCv+WDB3kcAozCuCIYkLvLhTJiPAPQbC3kYkQe7IDH5Pq5frXI/nXveyzKptRv16madCC3LiIK8lFaogdPSD5/ACJS48FBVIX8dV6TA/RZVFQxRBRb/fh+BHHXkTbch25wdj0AQ44o4eV2mBfTfVf24hZ5X1Dmx+tyThwXCYMF8HiNC4jysBiLrHGIvihskR5BUYBHAtEIfJSKMfLAguEYfbSsX/sC86+r8+bBSwAhkD0ViHyyAwM65OTuesyw7W8ym/1Tf2iEsLMtvOSJgBNLHM5ZjGGEqcFOBFQRmMrwcLu4fCIeAPiIwTquhRXVO49FWVQxEul24WolKKMqhCD4revfGG/lVTMY6y3hnzlWu1MFUb32g6DRtKLy3Kwx19XKkdjRunKPy9B9BwAJsGtk7i6Fl+/LlxW5VvpMhTdLedjfHC7WlE9e44nG7Urdiqx9n4a28QolRqfrGpuHFUvb8ej2L1mImY3dvT1f163ortk9DNh81sYd+Tya0E8atdkjFYyGrb7kVKXuH2Bk9SafSdunbR0ibbbMyeIc3VqV/2KlhWIsBwzL1rqnVE+qVXHHP20aey8yOlSnERe2bax9dk/6aVvHDUINWwzaI0aP5czgo+CdR3gEP3mLuo9/+/hojf2hF6aJhvyf+erVLDxqd2B2s8k5u6L7b50sod4fMba4BP2PVCNzv30egTCEJCpyBBYC5j4tHclzUg1e1PCj+NsTlraaEoTZUnMKKiJ/+t+MMVQRmJViwM4Hn5hwz4e8/AaYWDHY2BwAA',
    newsletterJid: '120363161513685998@newsletter', // Newsletter JID for menu forwarding
    updateZipUrl: 'https://github.com/GouthamSER/KuttuBot-MD/archive/refs/heads/main.zip', // Used for local/VPS update (ZIP)
    updateTarUrl: 'https://github.com/GouthamSER/KuttuBot-MD/archive/refs/heads/main.tar.gz', // Used for Heroku build trigger (tar.gz required by Platform API)
    
    // Knight API (primary downloader, others are fallback)
    knightApiBase: process.env.KNIGHT_API_BASE || 'https://knightbotapi.stream',
    knightApiKey: process.env.KNIGHT_API_KEY || 'knight',

    // Optional third-party keys (set as env vars on your host)
    removeBgApiKey: process.env.REMOVEBG_API_KEY || '', // https://www.remove.bg/api  (needed for .removebg)
    ocrSpaceApiKey: process.env.OCRSPACE_API_KEY || 'helloworld', // https://ocr.space/ocrapi (public demo key by default, heavily rate-limited)

    // Sticker Configuration
    packname: 'Kuttu Bot MD',
    
    // Bot Behavior
    selfMode: false, // Private mode - only owner can use commands
    blockedGroups: [], // Array of group JIDs to block when bot is in public mode (e.g., ['120363xxx@g.us'])
    autoRead: false,
    autoTyping: false,
    autoBio: false,
    autoSticker: false,
    autoReact: false,
    autoReactMode: 'bot', // set bot or all via cmd
    autoDownload: false,
    
    // Group Settings Defaults
    defaultGroupSettings: {
      antilink: false,
      antilinkAction: 'delete', // 'delete', 'kick', 'warn'
      antitag: false,
      antitagAction: 'delete',
      antiall: false, // Owner only - blocks all messages from non-admins
      antiviewonce: false,
      antibot: false,
      anticall: false, // Anti-call feature
      antigroupmention: false, // Anti-group mention feature
      antigroupmentionAction: 'delete', // 'delete', 'kick'
      welcome: false,
      welcomeMessage: '╭╼━≪•𝙽𝙴𝚆 𝙼𝙴𝙼𝙱𝙴𝚁•≫━╾╮\n┃𝚆𝙴𝙻𝙲𝙾𝙼𝙴: @user 👋\n┃Member count: #memberCount\n┃𝚃𝙸𝙼𝙴: time⏰\n╰━━━━━━━━━━━━━━━╯\n\n*@user* Welcome to *@group*! 🎉\n*Group 𝙳𝙴𝚂𝙲𝚁𝙸𝙿𝚃𝙸𝙾𝙽*\ngroupDesc\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ botName*',
      goodbye: false,
      goodbyeMessage: 'Goodbye @user 👋 We will never miss you!',
      antiSpam: false,
      antidelete: false,
      nsfw: false,
      detect: false,
      chatbot: false,
      autosticker: false // Auto-convert images/videos to stickers
    },
    
    // API Keys (add your own)
    apiKeys: {
      // Add API keys here if needed
      openai: '',
      deepai: '',
      remove_bg: ''
    },
    
    // Message Configuration
    messages: {
      wait: '⏳ Please wait...',
      success: '✅ Success!',
      error: '❌ Error occurred!',
      ownerOnly: '👑 This command is only for bot owner!',
      adminOnly: '🛡️ This command is only for group admins!',
      groupOnly: '👥 This command can only be used in groups!',
      privateOnly: '💬 This command can only be used in private chat!',
      botAdminNeeded: '🤖 Bot needs to be admin to execute this command!',
      invalidCommand: '❓ Invalid command! Type .menu for help'
    },
    
    // Timezone
    timezone: 'Asia/Kolkata',
    
    // Limits
    maxWarnings: 3,
    
    // Social Links (optional)
    social: {
      github: 'https://github.com/GouthamSER',
      instagram: 'https://instagram.com/im_goutham_josh',
      youtube: 'http://youtube.com/@killadi_chandu'
    }
};
