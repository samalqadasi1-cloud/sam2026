{\rtf1\ansi\ansicpg1252\cocoartf2577
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;\f1\fnil\fcharset0 HelveticaNeue;\f2\fnil\fcharset0 AppleColorEmoji;
\f3\fnil\fcharset178 GeezaPro;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const \{ Client, GatewayIntentBits \} = require('discord.js');\
\
const DISCORD_TOKEN = \uc0\u8235 \'93
\f1\fs26 \uc0\u8236 MTQxNzU1NDIyMjk3MDU2ODc0NA.GnMf-S.bEa4TIF28ciGstCfCHjhbK5Vh-2trXq9LneSug\uc0\u8235 \'94
\f0\fs24 \uc0\u8236 \
\
const client = new Client(\{ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] \});\
\
client.once('ready', () => \{\
    console.log('
\f2 \uc0\u9989 
\f0  
\f3 \'c7\'e1\'c8\'e6\'ca
\f0  
\f3 \'e3\'ca\'d5\'e1
\f0  
\f3 \'e6\'cc\'c7\'e5\'d2
\f0  
\f3 \'e1\'e1\'da\'e3\'e1
\f0 !');\
\});\
\
client.on('messageCreate', (message) => \{\
    if (message.content === '!test') \{\
        message.reply('
\f2 \uc0\u55356 \u57225 
\f0  
\f3 \'c7\'e1\'c8\'e6\'ca
\f0  
\f3 \'ed\'da\'e3\'e1
\f0  
\f3 \'c8\'e4\'cc\'c7\'cd
\f0 !');\
    \}\
\});\
\
client.login(DISCORD_TOKEN);\
}