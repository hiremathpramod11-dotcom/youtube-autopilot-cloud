require('dotenv').config();
const path = require('path');
const fs = require('fs').promises;
const fsSync = require('fs');
const { execSync } = require('child_process');
const { GoogleGenAI } = require('@google/genai');

console.log('═'.repeat(65));
console.log('☁️ YOUTUBE PERPETUAL LIFETIME CLOUD AUTOPILOT ENGINE');
console.log('   Mode: Perpetual Infinite Autonomous Production & Cloud Scheduling');
console.log('   Language: 100% English Global Curiosities, Mysteries & Inventions');
console.log('═'.repeat(65));

const EVERGREEN_TOPICS_POOL = [
  {
    title: 'The 12,000-Year-Old Megaliths of Göbekli Tepe 🏛️⚡ | Oldest Temple on Earth',
    topic: 'Gobekli Tepe Prehistoric Megaliths',
    wikiTitles: ['Göbekli_Tepe', 'Neolithic_architecture', 'Younger_Dryas'],
    hook: 'Built seven thousand years before Stonehenge and the Great Pyramids, a massive complex of carved stone pillars was discovered buried beneath a Turkish hilltop. Hunter-gatherers allegedly had no agriculture or wheel, yet they quarried and sculpted twenty-ton megaliths with astronomical alignments. Who really built Göbekli Tepe?',
    sections: [
      {
        title: '1. The Discovery That Rewrote History',
        narration: 'In 1994, archaeologist Klaus Schmidt uncovered circular enclosures with gigantic T-shaped pillars intricately carved with lions, scorpions, and vultures, predating all known human civilization.'
      },
      {
        title: '2. The Technology Paradox',
        narration: 'Standard history claims complex monumental architecture required farming surpluses and specialized labor. Göbekli Tepe proves monumental stone engineering existed while humans were still nomadic foragers.'
      },
      {
        title: '3. Deliberately Buried in Soil',
        narration: 'Most astonishing of all, the entire sanctuary was not destroyed by nature—it was deliberately backfilled with hundreds of tons of soil and entombed for reasons that remain a mystery.'
      },
      {
        title: '4. The Lost Ancestor Civilization',
        narration: 'Only five percent of the site has been excavated. What remains buried beneath the earth may soon reveal the forgotten beginnings of human knowledge.'
      }
    ],
    tags: ['Gobekli Tepe', 'Ancient History', 'Archaeology', 'Lost Civilizations', 'Ancient Mysteries', 'Stonehenge', 'Aperture']
  },
  {
    title: 'What If the Sun Disappeared for 7 Days? ☀️❄️ | Cosmic Survival Simulation',
    topic: 'What If the Sun Disappeared Simulation',
    wikiTitles: ['Sun', 'Atmosphere_of_Earth', 'Geothermal_energy'],
    hook: 'If the Sun vanished this instant, Earth would plunge into perpetual darkness in precisely eight minutes and twenty seconds. Without solar gravity, our planet would hurtle off into interstellar space at sixty-seven thousand miles per hour. Here is what would happen to humanity over the next seven days.',
    sections: [
      {
        title: '1. Day 1: The Final Twilight and Black Sky',
        narration: 'As the last rays of sunlight reach Earth, global temperatures drop by ten degrees within twenty-four hours. Photosynthesis stops instantly, and absolute panic grips the world.'
      },
      {
        title: '2. Days 2 to 4: The Deep Freeze Begins',
        narration: 'By Day Three, surface temperatures drop below freezing everywhere on Earth. The electrical grid buckles under demand as rivers, lakes, and power plants freeze solid.'
      },
      {
        title: '3. Days 5 to 7: Humanity Retreats Underground',
        narration: 'Only deep geothermal bunkers and nuclear submarine crews survive as surface temperatures hit minus one hundred degrees Fahrenheit and the oceans begin freezing from the surface downward.'
      },
      {
        title: '4. The Return of the Light',
        narration: 'When the Sun miraculously reappears, the shock of instant atmospheric reheating would unleash colossal storms, demonstrating the fragile razor-thin margin of cosmic habitability that protects Earth.'
      }
    ],
    tags: ['What If', 'Sun Disappears', 'Space Simulation', 'Astrophysics', 'Cosmic Catastrophe', 'Science Documentary', 'Aperture']
  },
  {
    title: 'The Deepest Hole on Earth: The Kola Superdeep Borehole 🕳️🔥 | Into the Abyss',
    topic: 'Kola Superdeep Borehole Geothermal Secrets',
    wikiTitles: ['Kola_Superdeep_Borehole', 'Earth%27s_crust', 'Geothermal_gradient'],
    hook: 'During the Cold War, Soviet scientists spent two decades drilling deeper into the Earth than anyone in human history. At over seven and a half miles down, the drill bits began melting in scorching heat, boiling water was discovered locked in stone, and subterranean acoustic sensors recorded bizarre sounds. Here is what they discovered at the gates of the underworld.',
    sections: [
      {
        title: '1. The 20-Year Race to the Earth Core',
        narration: 'Beginning in 1970 on the icy Kola Peninsula, Soviet drillers aimed to pierce straight through the continental crust to reach the boundary with the Earth mantle.'
      },
      {
        title: '2. Water Trapped in Solid Granite',
        narration: 'Geologists believed rocks at forty thousand feet would be bone-dry and dense. Instead, they found fractured rock saturated with boiling, pressurized water that defied all existing geological models.'
      },
      {
        title: '3. Extreme Temperatures That Melted Steel',
        narration: 'At twelve kilometers down, temperatures rocketed to three hundred and fifty-six degrees Fahrenheit, turning rock into plastic and forcing the team to weld the hole shut with a heavy steel cap.'
      },
      {
        title: '4. The Sealed Metal Cap Today',
        narration: 'Today, the site lies abandoned in the Russian Arctic, its seven-and-a-half-mile abyss sealed by a rusted metal hatch bolted into the ground—a testament to how little we know about what lies beneath our feet.'
      }
    ],
    tags: ['Kola Superdeep Borehole', 'Deep Earth', 'Geology', 'Science Documentary', 'Unsolved Mysteries', 'Earth Crust']
  },
  {
    title: 'The Unsolved Alien Radio Signal: The 1977 "Wow!" Signal 📡👽 | Cosmic Enigma',
    topic: 'The 1977 Wow Signal Deep Space Mystery',
    wikiTitles: ['Wow!_signal', 'Big_Ear', 'SETI'],
    hook: 'On August 15, 1977, the Big Ear radio telescope in Ohio detected a powerful narrowband radio burst originating from the constellation Sagittarius. It lasted for seventy-two seconds, peaked at thirty times louder than background cosmic noise, and matched the exact frequency of interstellar hydrogen. Forty-nine years later, scientists still cannot explain what broadcast it.',
    sections: [
      {
        title: '1. The 72-Second Cosmic Broadcast',
        narration: 'Astronomer Jerry Ehman was reviewing computer printouts when he spotted the alphanumeric sequence 6EQUJ5, representing an unprecedented spike in signal strength that prompted him to circle it in red ink and write "Wow!".'
      },
      {
        title: '2. The Hydrogen Line Connection',
        narration: 'The signal came in at fourteen hundred and twenty megahertz—the precise electromagnetic frequency where hydrogen naturally resonates, long considered the universal communication frequency for interstellar civilizations.'
      },
      {
        title: '3. Why It Was Never Natural Interference',
        narration: 'Every known natural astronomical source produces broad radio emissions. The Wow! Signal was razor-sharp, narrow-band, and never observed repeating, ruling out satellites, planets, or pulsars.'
      },
      {
        title: '4. Modern Deep Space Scans',
        narration: 'Modern radio observatories continuously train their dishes on Sagittarius. Whether it was a passing interstellar probe or a bizarre astrophysical flare, it remains humanity\'s closest encounter with the unknown.'
      }
    ],
    tags: ['Wow Signal', 'SETI', 'Space Mysteries', 'Alien Signal', 'Astrophysics', 'Cosmology', 'Science Documentary']
  },
  {
    title: 'The Sunken Pyramid City of Yonaguni 🌊🏛️ | Underwater Archaeology',
    topic: 'Yonaguni Underwater Monument Japan',
    wikiTitles: ['Yonaguni_Monument', 'Submerged_continent', 'Marine_geology'],
    hook: 'Off the coast of southern Japan lies a submerged stone structure rising eighty feet from the ocean floor. Featuring stepped terraces, straight ninety-degree walls, circular carved pillars, and massive carved channels, it resembles a submerged citadel. Was it built by an ice age civilization before sea levels rose ten thousand years ago?',
    sections: [
      {
        title: '1. Divers Discover a Sunken Megalith',
        narration: 'In 1986, a scuba diving instructor surveying hammerhead sharks stumbled upon colossal architectural monoliths carved from solid bedrock underwater.'
      },
      {
        title: '2. The Evidence of Human Craftsmanship',
        narration: 'Marine geologists documented two giant parallel steps, rectangular plazas, and rock faces with tool marks and drainage trenches that strongly resemble ancient Okinawan gusuku castles.'
      },
      {
        title: '3. The Ice Age Submersion Timeline',
        narration: 'The last time the Yonaguni plateau stood dry above sea level was over ten thousand years ago during the peak of the last glacial maximum. If artificial, it predates the oldest known cities on Earth.'
      },
      {
        title: '4. Nature or Lost Civilization?',
        narration: 'While some geologists argue natural sandstone fracturing formed the angles, the mystery of Yonaguni continues to captivate underwater explorers worldwide.'
      }
    ],
    tags: ['Yonaguni Monument', 'Underwater City', 'Ancient Mysteries', 'Archaeology', 'Sunken Ruins', 'Ocean Mysteries']
  },
  {
    title: 'The 100-Foot Void Hidden Inside the Great Pyramid 🔺📡 | Cosmic Particle Scans',
    topic: 'Great Pyramid ScanPyramids Void Discovery',
    wikiTitles: ['Great_Pyramid_of_Giza', 'ScanPyramids', 'Cosmic-ray_muon'],
    hook: 'For 4,500 years, the Great Pyramid of Giza was thought to have surrendered all its secrets. Then, in 2017, particle physicists tracked subatomic cosmic muons raining through the monument and discovered an impenetrable, sealed void at least one hundred feet long. What is sealed inside the heart of the pyramid?',
    sections: [
      {
        title: '1. Cosmic Rays Reveal an Invisible Chamber',
        narration: 'Muon radiography uses extraterrestrial particles created by exploding stars to scan solid stone like an X-ray. The results revealed an enormous hidden cavern directly above the Grand Gallery.'
      },
      {
        title: '2. The Structure Nature Could Not Build',
        narration: 'Calculations confirmed the void is deliberately constructed and spans over thirty meters in length, with cross-sections matching the monumental Grand Gallery below it.'
      },
      {
        title: '3. Why It Has Never Been Opened',
        narration: 'Because the void is encased in hundreds of feet of solid limestone, drilling into it risks structural collapse, leaving the world to speculate whether it holds sacred texts, ancient technology, or Pharaoh Khufu himself.'
      },
      {
        title: '4. The Robotic Exploration Ahead',
        narration: 'Engineers are now designing miniature blimp robots capable of slipping through tiny drill holes to illuminate a chamber untouched since the dawn of human civilization.'
      }
    ],
    tags: ['Great Pyramid', 'ScanPyramids', 'Ancient Egypt', 'Muon Radiography', 'Archaeology', 'Aperture']
  },
  {
    title: 'What If Earth Lost Gravity for Just 5 Seconds? 🌌💥 | Physical Reality Simulation',
    topic: 'What If Gravity Disappeared Simulation',
    wikiTitles: ['Gravity', 'Atmosphere_of_Earth', 'Earth%27s_rotation'],
    hook: 'Gravity is the invisible anchor holding every atom, ocean, and person to the surface of our planet. If gravity vanished for merely five seconds, the cosmic consequences would be instantaneous and catastrophic. Here is the physics of what would happen before gravity returned.',
    sections: [
      {
        title: '1. Second 1: Everything Becomes a Projectile',
        narration: 'Because Earth rotates at a thousand miles per hour, the instant gravity cuts out, everything not anchored to bedrock continues moving in a straight tangent into the sky.'
      },
      {
        title: '2. Seconds 2 to 3: The Oceans Explode Upward',
        narration: 'Without gravitational pressure, atmospheric gas and ocean water would explosively expand, turning trillions of gallons of water into a towering planetary mist.'
      },
      {
        title: '3. Seconds 4 to 5: Earth Core Expands',
        narration: 'The colossal molten core of Earth, compressed under billions of tons of weight, would surge outward, fracturing the continental crust in massive seismic spasms.'
      },
      {
        title: '4. The Crash: The Return of Gravity',
        narration: 'When gravity suddenly snaps back on, every airborne mountain, city, and sea would plummet back to the ground with the force of ten thousand nuclear detonations.'
      }
    ],
    tags: ['What If', 'Gravity Simulation', 'Physics Paradox', 'Earth Science', 'Cosmic Catastrophe', 'Aperture']
  },
  {
    title: 'The Unsolved Mystery of the Voynich Manuscript 📜🔍 | The Uncrackable Cipher',
    topic: 'Voynich Manuscript Unsolved Medieval Cipher',
    wikiTitles: ['Voynich_manuscript', 'Cryptography', 'Medieval_manuscript'],
    hook: 'Written in the early 1400s by an unknown scribe, the Voynich Manuscript contains two hundred and forty pages of bizarre botanical drawings, celestial star charts, and an untranslatable alien-like script. The greatest cryptanalysts, including Alan Turing and the NSA, failed to decipher a single word. Is it a lost language, or the greatest hoax in human history?',
    sections: [
      {
        title: '1. The 600-Year-Old Cryptographic Enigma',
        narration: 'Carbon dating confirms the calfskin vellum dates back to the early 15th century, ruling out modern forgery and placing it squarely in Renaissance Europe.'
      },
      {
        title: '2. Plants That Do Not Exist on Earth',
        narration: 'The botanical section features detailed illustrations of impossible hybrid plants with roots, leaves, and flowers that match no living species known to modern botany.'
      },
      {
        title: '3. The Mathematical Fingerprint of Real Language',
        narration: 'Linguistic analysis shows the script obeys Zipf Law, meaning word frequencies mirror natural human language rather than random gibberish, proving someone wrote with genuine intent.'
      },
      {
        title: '4. The AI Frontier',
        narration: 'Even cutting-edge deep learning models and neural networks have failed to break the code, preserving the Voynich manuscript as the most elusive puzzle in the history of literature.'
      }
    ],
    tags: ['Voynich Manuscript', 'Cryptography', 'Ancient Mysteries', 'History Unsolved', 'Medieval Enigma', 'Aperture']
  },
  {
    title: 'The Underground Metropolis of Derinkuyu 🏰⛏️ | 18 Stories Carved in Stone',
    topic: 'Derinkuyu Underground City Cappadocia',
    wikiTitles: ['Derinkuyu_underground_city', 'Cappadocia', 'Troglodyte'],
    hook: 'In 1963, a Turkish homeowner knocked down a basement wall and stumbled into an ancient subterranean tunnel. It led to an 18-story underground metropolis that plunged nearly three hundred feet deep into solid volcanic rock. Designed to shelter twenty thousand people with livestock, food stores, and ventilation shafts, who built Derinkuyu and what were they hiding from?',
    sections: [
      {
        title: '1. A Secret City Beneath the Floorboards',
        narration: 'Excavations revealed an astonishing complex equipped with private dwellings, winemaking rooms, stables, schools, and subterranean chapels connected by miles of tunnels.'
      },
      {
        title: '2. The Flawless Engineering Feat',
        narration: 'Over fifty vertical ventilation shafts circulate fresh air down to the deepest levels without allowing toxic gases to accumulate, an engineering triumph achieved with primitive iron tools.'
      },
      {
        title: '3. The Impenetrable Rolling Stone Doors',
        narration: 'Each level could be sealed off from the inside using thousand-pound circular rolling stone doors, turning the underground city into a fortress against surface invaders.'
      },
      {
        title: '4. Ancient Refuge or Forgotten Cataclysm?',
        narration: 'While used by early Christians fleeing Roman persecution, geological evidence suggests parts of the subterranean labyrinth may date back thousands of years earlier to the mysterious Phrygians or Hittites.'
      }
    ],
    tags: ['Derinkuyu', 'Underground City', 'Cappadocia', 'Ancient Engineering', 'Archaeology', 'Aperture']
  },
  {
    title: 'The Bloop: What Made the Loudest Sound in Ocean History? 🌊🐋 | Deep Abyss Acoustic Riddle',
    topic: 'The Bloop Deep Ocean Sound Mystery',
    wikiTitles: ['Bloop', 'National_Oceanic_and_Atmospheric_Administration', 'Sound_surveillance_system'],
    hook: 'In 1997, deep-sea hydrophone arrays placed across thousands of miles of the southern Pacific recorded a low-frequency sound so immense that it was detected on underwater microphones over three thousand miles apart. It matched the organic acoustic profile of a marine creature, but was several times louder than the largest blue whale. What lurks in the ocean abyss?',
    sections: [
      {
        title: '1. The 1997 Pacific Hydrophone Shockwave',
        narration: 'The Equatorial Pacific Ocean autonomous hydrophone array recorded an ultra-low frequency acoustic burst lasting over one minute that reverberated across entire ocean basins.'
      },
      {
        title: '2. The Biological Signature Debate',
        narration: 'Acoustic engineers noted the rising frequency sweep resembled the vocalization of living organisms, sparking scientific debate over whether an undiscovered abyssal creature produced it.'
      },
      {
        title: '3. The Icequake Theory',
        narration: 'Years later, NOAA suggested colossal Antarctic icebergs fracturing and scraping against the ocean floor could generate massive acoustic pressure waves matching the Bloop profile.'
      },
      {
        title: '4. The Unmapped Depths',
        narration: 'With over eighty percent of the world oceans remaining unmapped and unobserved, the Bloop stands as a haunting reminder of the deep cosmic mysteries hidden right beneath the waves.'
      }
    ],
    tags: ['The Bloop', 'Deep Ocean', 'Ocean Mysteries', 'NOAA', 'Abyss', 'Marine Biology', 'Aperture']
  }
];

async function autoExpandCalendar(calendar) {
  const pending = calendar.filter(c => c.status === 'pending');
  if (pending.length >= 15) return calendar;

  console.log(`⚡ Pending queue has ${pending.length} days (target minimum: 15). Expanding calendar via AI...`);
  const lastDay = calendar[calendar.length - 1]?.day || 34;
  const lastDate = new Date(calendar[calendar.length - 1]?.scheduledDate || new Date());

  const prompt = `You are the lead executive writer for the legendary global channels Aperture, What If, and Thoughty2.
Your goal is to engineer 5 viral video scripts that mirror the exact narrative depth, existential tension, and curiosity triggers of Aperture and What If.

Topics MUST be in English and cover:
- Cosmic "What If" simulations (e.g. Earth without gravity, rogue black hole inbound, collision with Andromeda)
- Deep ocean abyss mysteries & bizarre marine anomalies
- Ancient engineering enigmas & megalithic precision masonry (Great Pyramid Muon Void, Baalbek, Göbekli Tepe, Tiwanaku)
- Unsolved scientific paradoxes, quantum anomalies, or classified acoustic phenomena

Narrative Rules (The Aperture Blueprint):
1. Zero Greetings: Never start with "Hello", "Welcome", or "In this video". Start immediately with the mind-bending reality.
2. High Stakes & Scale: Constantly contrast human scale with cosmic or geological scale.
3. Open Loops: Pose questions that force the viewer to watch till the final second.

Return ONLY a valid JSON array of objects with this schema:
[
  {
    "title": "Aperture-style Provocative Title (under 75 chars, maximum 1 subtle emoji)",
    "topic": "Brief topic summary",
    "wikiTitles": ["ValidWikipediaPage1", "ValidWikipediaPage2", "ValidWikipediaPage3"],
    "hook": "Aperture-style Existential Hook: 3 gripping sentences posing a profound question that challenges reality",
    "sections": [
      {
        "title": "1. Section Heading",
        "narration": "Deep, atmospheric, cinematic storytelling explaining the science, theory, and unsolved paradox."
      },
      {
        "title": "2. Section Heading",
        "narration": "Detailed storytelling exploring the anomalies and data."
      },
      {
        "title": "3. Section Heading",
        "narration": "Deepening the mystery with historical or scientific evidence."
      },
      {
        "title": "4. Section Heading",
        "narration": "Mind-bending philosophical conclusion leaving the audience in awe."
      }
    ],
    "tags": ["Aperture", "What If", "Science Documentary", "World Mysteries", "Unsolved Mysteries", "Cosmology"]
  }
]`;

  let newTopics = [];

  // Attempt 1: OpenRouter Llama 3.3 70B
  if (process.env.OPENROUTER_API_KEY) {
    try {
      console.log('🤖 Querying OpenRouter Llama 3.3 70B for global mystery scripts...');
      const axios = require('axios');
      const orRes = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
        model: 'meta-llama/llama-3.3-70b-instruct',
        messages: [{ role: 'user', content: prompt }]
      }, {
        headers: {
          'Authorization': 'Bearer ' + process.env.OPENROUTER_API_KEY,
          'HTTP-Referer': 'https://kannadiga369.com',
          'X-Title': 'Kannadiga 369'
        },
        timeout: 45000
      });
      const text = orRes.data.choices[0]?.message?.content;
      const match = text?.match(/\[\s*\{[\s\S]*\}\s*\]/);
      if (match) newTopics = JSON.parse(match[0]);
    } catch (e) {
      console.warn('OpenRouter expansion notice:', e.message);
    }
  }

  // Attempt 2: Gemini Flash fallback
  if (newTopics.length === 0 && process.env.GEMINI_API_KEY) {
    try {
      console.log('🤖 Querying Gemini Flash for global mystery scripts...');
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-flash-latest',
        contents: prompt
      });
      const text = response.text;
      const match = text?.match(/\[\s*\{[\s\S]*\}\s*\]/);
      if (match) newTopics = JSON.parse(match[0]);
    } catch (e) {
      console.warn('Gemini expansion notice:', e.message);
    }
  }

  // Attempt 3: Evergreen Curated Pool fallback
  if (newTopics.length === 0) {
    console.log('🛡️ Using Evergreen Global Mysteries Pool fallback...');
    const existingTitles = new Set(calendar.map(c => c.title));
    newTopics = EVERGREEN_TOPICS_POOL.filter(p => !existingTitles.has(p.title));
  }

  if (newTopics.length > 0) {
    for (let i = 0; i < newTopics.length; i++) {
      const t = newTopics[i];
      const nextDate = new Date(lastDate.getTime() + ((i + 1) * 24 * 60 * 60 * 1000)).toISOString();
      calendar.push({
        day: lastDay + i + 1,
        status: 'pending',
        scheduledDate: nextDate,
        title: t.title,
        topic: t.topic,
        wikiTitles: t.wikiTitles || ['Universe', 'Ocean'],
        hook: t.hook,
        sections: t.sections || [],
        tags: t.tags || ['World Mysteries', 'Science Facts', 'Unsolved Mysteries', 'Mind Blowing', 'Curiosities']
      });
    }
    console.log(`✓ Added ${newTopics.length} new days! Total programmed days: ${calendar.length}`);
  }

  return calendar;
}

function hasValidOAuthConfig() {
  const tokenPath = path.join(__dirname, '..', 'config', 'tokens.json');
  const credsPath = path.join(__dirname, '..', 'config', 'credentials.json');
  if (!fsSync.existsSync(tokenPath)) return { ok: false, reason: 'missing config/tokens.json' };
  try {
    const tokenData = JSON.parse(fsSync.readFileSync(tokenPath, 'utf8'));
    let creds = {};
    if (fsSync.existsSync(credsPath)) {
      creds = JSON.parse(fsSync.readFileSync(credsPath, 'utf8'));
    }
    const tok = tokenData.youtube || tokenData || {};
    const pickValid = (...vals) => vals.find(v => v && typeof v === 'string' && !v.startsWith('YOUR_'));
    const clientId = pickValid(creds.youtube?.client_id, creds.installed?.client_id, creds.web?.client_id, creds.client_id, tok.client_id);
    const clientSecret = pickValid(creds.youtube?.client_secret, creds.installed?.client_secret, creds.web?.client_secret, creds.client_secret, tok.client_secret);
    const refreshToken = pickValid(tok.refresh_token);
    if (!clientId || !clientSecret) return { ok: false, reason: 'missing valid client_id/client_secret in YOUTUBE_CREDENTIALS_JSON' };
    if (!refreshToken) return { ok: false, reason: 'missing valid refresh_token in YOUTUBE_TOKENS_JSON' };
    return { ok: true };
  } catch (e) {
    return { ok: false, reason: `invalid OAuth JSON: ${e.message}` };
  }
}

async function run() {
  const oauthCheck = hasValidOAuthConfig();
  if (!oauthCheck.ok) {
    console.warn(`⚠️ Pre-flight OAuth check skipped batch cleanly: ${oauthCheck.reason}`);
    console.warn('ℹ️ Action needed to resume uploads for P.Kannadiga: update YOUTUBE_CREDENTIALS_JSON / YOUTUBE_TOKENS_JSON in GitHub Secrets.');
    return;
  }

  const calendarPath = path.join(__dirname, '..', 'data', '30_day_calendar.json');
  if (!fsSync.existsSync(calendarPath)) {
    console.error('Calendar file not found:', calendarPath);
    process.exit(1);
  }

  let calendar = JSON.parse(await fs.readFile(calendarPath, 'utf8'));

  // Ensure calendar perpetually expands for full 365+ days
  calendar = await autoExpandCalendar(calendar);
  await fs.writeFile(calendarPath, JSON.stringify(calendar, null, 2), 'utf8');

  let scheduledCount = 0;
  let quotaReached = false;
  const encounteredErrors = [];

  // Phase 1: Backfill missing companion Shorts on scheduled days
  const missingShorts = calendar.filter(c => c.status === 'scheduled' && !c.shortVideoId && c.day >= 6);
  if (missingShorts.length > 0) {
    console.log(`⚡ Found ${missingShorts.length} scheduled days missing companion Shorts. Prioritizing: Days [${missingShorts.map(m => m.day).join(', ')}]`);
    for (const item of missingShorts) {
      console.log(`\n☁️ [Cloud Job] Producing missing companion Short for Day ${item.day}: ${item.title}`);
      try {
        execSync(`node scripts/produce-companion-short.js ${item.day}`, {
          stdio: 'inherit',
          cwd: path.join(__dirname, '..')
        });
        scheduledCount++;
      } catch (err) {
        console.error(`⚠️ Notice on Day ${item.day} Short:`, err.message);
        if (err.message.includes('quotaExceeded') || err.message.includes('exceeded the number of videos') || err.message.includes('uploadLimitExceeded')) {
          console.log('Reached daily YouTube upload limit. Will resume on next cloud trigger.');
          quotaReached = true;
          break;
        } else {
          encounteredErrors.push(`Day ${item.day} Short: ${err.message}`);
        }
      }

      calendar = JSON.parse(await fs.readFile(calendarPath, 'utf8'));
      if (calendar.find(c => c.day === item.day)?.preRenderedShort) {
        console.log(`⏳ Day ${item.day} Short reached upload limit and is pre-rendered for next window.`);
        quotaReached = true;
        break;
      }
    }
  }

  if (quotaReached) {
    console.log('Daily YouTube upload quota reached. Safe exit; will resume on next scheduled trigger.');
    return;
  }

  const pending = calendar.filter(c => c.status === 'pending');
  console.log(`📊 Total Programmed Days: ${calendar.length}`);
  console.log(`⏳ Pending Days to Schedule: ${pending.length}`);

  if (pending.length === 0) {
    console.log('🎉 All available days are scheduled in YouTube cloud!');
    return;
  }

  // Process next pending batch (up to 4-5 videos per cloud run to stay within daily quota)
  const batch = pending.slice(0, 5);
  console.log(`🚀 Processing Cloud Batch of ${batch.length} days: Days [${batch.map(b => b.day).join(', ')}]`);

  for (const item of batch) {
    console.log(`\n☁️ [Cloud Job] Producing & Scheduling Day ${item.day}: ${item.title}`);
    try {
      execSync(`node scripts/produce-scheduled-video.js ${item.day}`, {
        stdio: 'inherit',
        cwd: path.join(__dirname, '..')
      });
      scheduledCount++;
    } catch (err) {
      console.error(`⚠️ Notice on Day ${item.day}:`, err.message);
      if (err.message.includes('quotaExceeded') || err.message.includes('exceeded the number of videos') || err.message.includes('uploadLimitExceeded')) {
        console.log('Reached daily YouTube upload limit. Next batch will run on tomorrow’s cloud trigger.');
        quotaReached = true;
        break;
      } else {
        encounteredErrors.push(`Day ${item.day}: ${err.message}`);
      }
    }

    calendar = JSON.parse(await fs.readFile(calendarPath, 'utf8'));
    if (calendar.find(c => c.day === item.day)?.preRenderedVideo) {
      console.log(`⏳ Day ${item.day} Long-Form reached upload limit and is pre-rendered for next window.`);
      quotaReached = true;
      break;
    }
  }

  console.log('\n═'.repeat(65));
  console.log(`✅ Cloud batch run complete. Scheduled ${scheduledCount} days.`);
  console.log('═'.repeat(65));

  if (scheduledCount === 0 && encounteredErrors.length > 0 && !quotaReached) {
    throw new Error('Cloud batch failed to schedule any videos:\n' + encounteredErrors.join('\n'));
  }
}

run().catch(err => {
  console.error('Fatal cloud error:', err);
  process.exit(1);
});
