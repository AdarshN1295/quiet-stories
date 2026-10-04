// Picks up any image dropped into src/assets/Stories/<story-no>/ — no code
// changes needed to add covers or chapter art for a story.
// Expected file names inside each story's folder:
//   hp-cover.*  -> homeImage (shown on the homepage / story cards)
//   st-cover.*  -> storyImage (story page banner background)
//   cp1.* .. cpN.* -> chapter[N - 1].image
const storyImageModules = import.meta.glob("/src/assets/Stories/*/*.{png,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

export const storyAssets = Object.entries(storyImageModules).reduce((map, [path, url]) => {
  const match = path.match(/\/Stories\/([^/]+)\/([^/.]+)\.[^./]+$/);
  if (!match) return map;
  const [, no, name] = match;
  map[no] = map[no] || {};
  map[no][name] = url;
  return map;
}, {});

function withStoryImages(story) {
  const assets = storyAssets[story.no] || {};
  return {
    ...story,
    homeImage: assets["hp-cover"] || story.image,
    storyImage: assets["st-cover"] || story.image,
    chapters: story.chapters.map((chapter, index) => ({
      ...chapter,
      image: assets[`cp${index + 1}`] || chapter.image,
    })),
  };
}

const rawStories = [
  {
    no: "01",
    title: "The Girl Beneath the Sea",
    tagline: "He jumped into the sea to save a stranger. He came back with a secret.",
    tags: ["Drama", "Rescue", "Hope"],
    readTime: "12 min read",
    image:
      " ",
    heroQuote: ["A dive. A girl. A secret."],
    chapters: [
      {
        title: "The Visa Trip",
        paragraphs: [
          "Adarsh had one goal: to leave his comfort zone and build a tougher life abroad. After a painful breakup, he decided that studying overseas would give him exactly what he wanted—pressure, competition, part-time work, self-study, and a completely new life. With his documents and finances finally ready, only the visa appointment remained.",
          "He and his consultant travelled to Mumbai a day early and, instead of staying in their room, Adarsh convinced him to explore the city. After Marine Drive, Juhu Beach and some street food, they ended up near the seaport, watching massive ships and buses being transported across the water. They were taking pictures, completely unaware that one of those buses was about to turn their ordinary evening into a nightmare."
        ],
        reflection: "Sometimes, an ordinary day quietly carries the beginning of something extraordinary.",
        image:
          "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Fall",
        paragraphs: [
          "A sudden mechanical failure sent a bus rushing toward the edge of the cliff. The driver jumped out, but the bus crashed into the barrier and plunged into the sea.",
          "Forty passengers were inside. Without thinking about his own safety, Adarsh handed his phone to his consultant and jumped after them. He helped several passengers escape while other swimmers joined the rescue. Eventually, almost everyone reached the surface. But when they counted the survivors, one girl was missing.",
          "Her mother desperately told Adarsh that her daughter had been sleeping near the driver. The bus had sunk almost vertically, meaning she was likely trapped at the bottom. Everyone begged Adarsh not to go back. He looked at the water, took one breath and dived again."
        ],
        reflection: "Courage begins when fear becomes smaller than someone's desperate need for help.",
        image:
          "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Girl",
        paragraphs: [
          "Adarsh reached the sunken bus and found the girl unconscious inside. With his lungs burning and his strength fading, he managed to pull her free and began the difficult ascent. She briefly regained consciousness but quickly started struggling. Adarsh kept her calm and guided her toward the surface.",
          "When they finally reached the top, she collapsed again. Her mother was crying as Adarsh immediately began CPR. After several desperate attempts, the girl suddenly coughed and seawater spilled from her mouth.",
          "She was alive. As the ambulance arrived, she looked at Adarsh and silently mouthed, \"Thank you.\" He smiled and waved goodbye, believing they would never meet again. He was wrong."
        ],
        reflection: "He saved a stranger that day, unaware she would soon become unforgettable.",
        image:
          "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Message",
        paragraphs: [
          "The rescue became viral overnight. Videos of Adarsh's dives spread across social media, turning an ordinary student into a national sensation. His family called, strangers followed him, and news channels began covering his story. But Adarsh had another problem—his passport had fallen into the sea during the rescue.",
          "Just when he thought his visa plans were ruined, authorities began arranging emergency assistance. Then, among thousands of notifications, one message caught his attention: \"I know you kissed her in the deep sea.\" Adarsh froze. Nobody should have known about that moment. He replied, asking who the person was. The answer was simple: a location, a time, and one instruction—\"Meet me tomorrow.\""
        ],
        reflection: "The strangest messages sometimes arrive carrying secrets nobody else should know.",
        image:
          "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Secret",
        paragraphs: [
          "Adarsh arrived at the restaurant expecting a stranger. Instead, he found the girl he had rescued sitting across the room. She was the one who had sent the message. She remembered everything from beneath the water, including the moment Adarsh had tried to share his remaining breath with her.",
          "Their conversation soon moved beyond the accident. She asked about his life, his breakup and his dream of studying abroad. He told her everything. She smiled and softly said, \"Awww.\" That evening became the beginning of something neither had expected. They exchanged numbers, started talking every day and slowly became close.",
          "Their friendship eventually turned romantic, but the more they discovered about each other, the more Adarsh realized that the girl he had saved wasn't as simple as she seemed. Saving her from the sea had been the easy part."
        ],
        reflection: "He thought saving her was the story; meeting her was where everything truly began.",
        image:
          "https://images.unsplash.com/photo-1530053969600-caed2596d242?auto=format&fit=crop&w=1000&q=80",
      }
    ],
    closingQuote: "Sometimes the bravest thing anyone does is simply not look away.",
  },
  {
    no: "02",
    title: "The Tiger Between Us",
    tagline: "A family trip turns into an unexpected love story.",
    tags: ["Adventure", "Courage", "Love", "Wildlife"],
    readTime: "14 min read",
    image:
      "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1400&q=80",
    heroQuote: ["Sometimes courage", "finds you first."],
    chapters: [
      {
        title: "The Unexpected Stranger",
        paragraphs: [
          "Anvi plans a perfect family holiday from Munnar to Madhya Pradesh, visiting Mahakal, Omkareshwar and Pachmarhi before settling into a beautiful jungle resort. While enjoying the resort, she notices a mysterious, fit young man named Adarsh staying alone in a luxury cabin nearby. His calm personality, old melodies and love for solitude immediately catch her attention.",
          "Later, she sees him swimming effortlessly under the pool lights. When she tries introducing herself, Adarsh unknowingly ignores her while diving underwater, leaving Anvi annoyed and embarrassed. Neither realizes that the next morning, they will be forced to share the same jungle safari."
        ],
        reflection: "Sometimes the person who annoys you first becomes the person you remember forever.",
        image:
          "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "Into the Jungle",
        paragraphs: [
          "The next morning, Anvi's family and Adarsh join the same Satpura jungle safari. The guide mentions a newly transferred Bengal tiger from Kanha, unfamiliar with tourists and therefore unpredictable.",
          "Adarsh immediately senses the danger and discusses precautions with the guide and driver. Everything seems calm until Anvi's younger brother urgently needs to stop. Despite Adarsh's warning, Anvi angrily insists on stopping the jeep.",
          "The moment they step out, Adarsh notices something strange—the jungle has suddenly become completely silent, and birds are flying unusually high. Then, from the trees, a tiger appears."
        ],
        reflection: "The jungle had gone silent, but none of them understood what that silence meant.",
        image:
          "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Tiger",
        paragraphs: [
          "The tiger charges toward Anvi's younger brother. Without thinking about herself, Anvi jumps between them to protect him. The tiger turns toward her, attacking with terrifying speed. Her family tries to pull her back, while Adarsh watches her sacrifice everything for her brother. He immediately decides to intervene. After handing his phone to Anvi's mother, Adarsh runs toward the tiger and pushes it away from her. The animal claws his forearm and chest, but Adarsh continues fighting desperately until the guide and Anvi's father manage to get her back into the vehicle.",
          "The tranquilizer finally takes effect, but not before Adarsh suffers serious injuries and collapses."
        ],
        reflection: "He didn't save her because he knew her; he saved her because he understood her heart.",
        image:
          "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "After the Roar",
        paragraphs: [
          "Adarsh wakes up in a hospital with his arm heavily bandaged and deep scratches across his chest. Anvi is sitting beside him, holding his hand, with injuries of her own. When he opens his eyes, she immediately calls her family and apologizes for everything, including their argument at the pool. Adarsh laughs and explains that he had never ignored her—he had simply wanted to experience the silence beneath the water. Their misunderstanding finally disappears. Anvi introduces herself properly, and her family invites Adarsh to dinner as a gesture of gratitude. During the meal, Anvi shyly feeds him while their eyes meet across the table, creating a quiet moment neither of them forgets."
        ],
        reflection: "Some misunderstandings disappear in seconds when two people finally choose to understand each other.",
        image:
          "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "Abhi Na Jaao",
        paragraphs: [
          "After dinner, Adarsh and Anvi walk through the garden and talk about relationships, travel and the kind of future they want. Before leaving, Anvi demands that Adarsh sing an old song.",
          "He refuses at first, but eventually begins singing a familiar melody. When she doesn't recognize it and starts walking away disappointed, Adarsh catches her hand and continues, \"Abhi na jaao chhod kar, ke dil abhi bhara nahi...\" Anvi turns around, overwhelmed by the unexpected moment, and hugs him tightly. Their emotions finally become impossible to hide. They share a gentle kiss and quietly begin a relationship. The next morning, they say goodbye with one final secret hug and promise to stay connected. Neither knows where their new journey will lead."
        ],
        reflection: "They came to the jungle as strangers and left knowing they had found something rare.",
        image:
          "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=80",
      }
    ],
    closingQuote: "The bravest moments rarely feel brave while they're happening.",
  },
  {
    no: "03",
    title: "The Girl in the Coupe",
    tagline: "One overnight journey. One mysterious girl. No trace of her.",
    tags: ["Thriller", "Horror"],
    readTime: "15 min read",
    image:
      "https://images.unsplash.com/photo-1755624361318-fb4575756ca5?auto=format&fit=crop&w=1400&q=80",
    heroQuote: [
      "A stranger, a journey,",
      "a ghost."
    ],
    chapters: [
      {
        title: "The Empty Coupe",
        paragraphs: [
          "Adarsh boards a train from Ahmedabad to Indore, finally experiencing something he had always wanted—a private two-person coupe all to himself. As the train leaves the station, he switches off the lights, puts on his earphones and watches the city lights disappear into the darkness. Just when he begins enjoying the peaceful journey, someone knocks on his coupe door.",
          "Standing outside is a beautiful girl dressed in red traditional clothes. She introduces herself as Nitika, or Niti, and calmly tells him that she is his coupe mate. Adarsh is surprised but welcomes her inside. Their simple introduction soon turns into laughter, teasing and a surprisingly comfortable friendship.",
        ],
        reflection: "Sometimes solitude ends with a knock from someone you were never expecting.",
        image:
          "https://images.unsplash.com/photo-1755624361318-fb4575756ca5?auto=format&fit=crop&w=1000&q=80",
        caption: "Some people just feel like a different kind of story...",
      },
      {
        title: "The Girl in Red",
        paragraphs: [
          "Niti and Adarsh spend the journey sharing food, jokes and embarrassing stories. Over pizza, their conversation turns strangely personal when Niti starts talking about ghosts and a mysterious girl supposedly seen wandering through trains at night. Adarsh laughs at her stories, convinced she is only trying to scare him. Their teasing takes a serious turn when Niti tells him that perhaps his habit of travelling alone is why people get hurt by him. Adarsh suddenly becomes quiet.",
          "After apologizing, Niti asks about his past, and he finally tells her about his breakup, betrayal and the pain he has been carrying. For the first time that night, their conversation becomes completely honest.",
        ],
        reflection: "Two strangers can sometimes understand wounds that familiar people never noticed.",
        image:
          "https://images.unsplash.com/photo-1694010785153-d41819fcfe55?auto=format&fit=crop&w=1000&q=80",
        caption: "Some conversations feel like home...",
      },
      {
        title: "The Urban Legend",
        paragraphs: [
          "As the night deepens, Niti reveals more about the train's ghost story. According to the legend, a girl once disappeared from the same route and is believed to wander through the train at night, talking to lonely passengers. Niti jokes that perhaps the ghost has already found Adarsh.",
          "He plays along, but secretly studies her behavior. She feels warm, breathes normally and leaves a familiar fragrance behind, convincing him that her ghost act is simply an elaborate prank. They continue talking through the entire night, discussing relationships, fear, loneliness and life. Niti never reveals where she came from or where she is going.",
          "Strangely, Adarsh doesn't feel suspicious anymore. He simply enjoys having someone beside him."
        ],
        reflection: "The more mysterious she became, the less Adarsh wanted to know the truth.",
        image:
          "https://images.unsplash.com/photo-1712115254751-f9dd7711ce1b?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Missing Girl",
        paragraphs: [
          "Morning arrives, and the train finally reaches its destination. Adarsh steps outside the coupe and waits while Niti puts on her sandals. He casually tells her to hurry because the train could move again. A railway service worker suddenly enters the compartment, forcing Adarsh to stop him. \"There's a girl inside. Give her some privacy.\" The worker stares at him strangely. \"Girl? Sir, there's nobody here.\" Adarsh turns around. The coupe is empty. Niti is gone. Her belongings are gone.",
          "There isn't even a trace that another passenger had been there. Adarsh stands frozen, unable to understand what he is seeing. The worker insists that Adarsh was the only passenger assigned to that coupe.",
        ],
        reflection: "The journey had ended, but the person beside him had somehow vanished.",
        image:
          "https://images.unsplash.com/photo-1646607796792-779ffefdd1b5?auto=format&fit=crop&w=1000&q=80",
        caption: "Some people are meant to be a beautiful chapter, not the whole book.",
      },
      {
        title: "The Passenger Who Never Existed",
        paragraphs: [
          "Adarsh refuses to believe what happened and checks the compartment repeatedly. He asks railway staff about Nitika, but nobody recognizes the name. Even the passenger records show only one occupant in his coupe. Then he notices something that makes his blood run cold—a faint red thread caught near the seat where Niti had been sitting. He remembers her stories, her strange answers and the way she knew things about him that he had never told her.",
          "Finally, he searches the train's old ghost legend online and finds a photograph attached to an article about a girl who disappeared years ago. The girl in the photograph is wearing the same red traditional clothes. It is Niti. Adarsh stares at the screen, remembering her final words from the previous night: \"You shouldn't be afraid of ghosts. Sometimes they're just people who don't want to be forgotten.\"",
        ],
        reflection: "He boarded the train alone, but something followed him home.",
        image:
          "https://images.unsplash.com/photo-1721832281424-9ab52e8a6be7?auto=format&fit=crop&w=1000&q=80",
        caption: "Not all endings are sad. Some are just... quiet.",
      },
    ],
    closingQuote:
      "Not every meeting is meant to last forever. Some are just meant to make you feel a little more alive.",
  },
  {
    no: "04",
    title: "The Life I Left Behind",
    tagline: "He went to Venice to escape his past, only to find it waiting.",
    tags: ["Friendship", "Destiny", "Drama", "Emotional"],
    readTime: "16 min read",
    image:
      "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1400&q=80",
    heroQuote: ["Sometimes,", "home is someone."],
    chapters: [
      {
        title: "Marina",
        paragraphs: [
          "Adarsh sits inside his counsellor's cabin, repeatedly mentioning only one name—Marina. The counsellor asks why he doesn't simply meet her again, but Adarsh's mind drifts into a painful memory: Marina crying as he promises that he will return after a few months. When the counsellor reminds him that some people rebuild their lives even after losing everything, Adarsh finally loses his composure. \"It's been a month! How do you think she's waiting for me?\" he shouts before revealing the message that changed everything—Marina is pregnant.",
          "The counsellor urges him to return, not only for her, but to finally confront the guilt he has been carrying.",
        ],
        reflection: "Sometimes running from the past only gives it more time to catch up.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Girl in Venice",
        paragraphs: [
          "Adarsh takes a month's leave and flies to Venice, hoping distance will clear his mind. The moment he arrives, however, his memories begin overwhelming him. While exploring the city, he notices a beautiful woman crying alone on the street. Her name is Marina. She initially asks him to leave her alone, but Adarsh stays beside her and gently asks what happened.",
          "Eventually, she tells him that after her parents died, her uncle took control of their property, forced her out and left her with almost nothing. Adarsh takes her to an affordable clothing store, helps her buy essentials and offers her his room for the night. He sleeps on the couch while she takes the bed, unaware that this simple act of kindness will change both their lives."
        ],
        reflection: "He arrived in Venice searching for peace and found someone searching for a home.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "A Home in Venice",
        paragraphs: [
          "During the freezing night, Marina notices Adarsh shivering on the couch and quietly invites him to share the warmth of the bed. The next morning, she prepares tea for him, becoming his unofficial guide through Venice. Days turn into weeks as they explore canals, narrow streets and quiet corners of the city.",
          "Adarsh instinctively protects Marina in crowded places, making her feel safe in a way she hasn't felt since losing her parents. Eventually, he tells her about his breakup and the pain he has been hiding.",
          "A single tear escapes his eye while he talks about the memories that still hurt. Marina gently embraces him and whispers, \"Don't be sad.\" Their comfort slowly becomes affection, and their affection becomes something neither of them expected."
        ],
        reflection: "Two broken people found warmth in each other before either understood what love meant.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Message",
        paragraphs: [
          "As Adarsh's departure approaches, Marina becomes increasingly afraid of losing him. The night before his flight, they share an emotional and deeply intimate evening, believing it may be their last. The following morning, Marina hides Adarsh's travel bag, desperately trying to keep him from leaving. Adarsh, already worried about his responsibilities back home, becomes frustrated and angry. Their argument escalates, and he finally walks out without looking back.",
          "Hours later, his phone vibrates. One message from Marina stops him completely: \"I'm pregnant.\" Before he can process it, the memory disappears as an air hostess wakes him from his thoughts. \"Sir, please fasten your seat belt. We're about to land.\" Adarsh looks out of the window, realizing he has finally returned to Venice—not as a tourist, but as someone searching for his family.",
        ],
        reflection: "The message he feared most became the reason he could never truly leave her.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "Coming Home",
        paragraphs: [
          "After landing, Adarsh returns to the places he remembers from Venice. Suddenly, he sees a group of men harassing a woman and trying to snatch her bag. He rushes toward them, ready to intervene, only to freeze when he recognizes the woman—Marina. Beside her stands a little girl. His daughter. Marina is furious and pushes him away, still carrying the pain of his departure, but Adarsh refuses to walk away again. He meets little Tia and kisses her forehead for the first time. Later, at Marina's home, the landlord arrives demanding overdue rent. Adarsh quietly pays everything and announces, \"We're leaving tomorrow. She's my wife, and Tia is my daughter. We're going to India.\" Marina is stunned, especially because she has no proper documents. Adarsh uses every connection he can to bring them to India. Months later, surrounded by family, he marries Marina in a beautiful celebration. This time, when he promises to stay, he means it."
        ],
        reflection: "He once promised to return after a few months; this time, he returned to stay forever.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
    ],
    closingQuote: "Some bonds are decided long before either side realizes it.",
  },
  {
    no: "05",
    title: "The Comfort I Needed",
    tagline: "After losing everything, Adarsh found comfort in an unexpected stranger.",
    tags: ["Healing", "Comfort"],
    readTime: "14 min read",
    image:
      "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1400&q=80",
    heroQuote: ["Someone,", "finally stayed."],
    chapters: [
      {
        title: "Hundreds of Dreams",
        paragraphs: [
          "Adarsh grows up carrying hundreds of dreams and an obsession with becoming his best version. But life keeps answering him with failure—sports, college, relationships, higher studies, technology, accidents and problems at home. The person he once trusted most, his girlfriend, betrays him and leaves behind a silence he doesn't know how to fill.",
          "His brother becomes the only person he can still talk to, until even that relationship cracks when his brother harshly criticizes the dream Adarsh has been working so hard to achieve. For the first time, Adarsh feels completely alone.",
        ],
        reflection: "Sometimes the hardest part of failure is having nobody left to tell about it.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Girl on the Highway",
        paragraphs: [
          "Unable to control his emotions, Adarsh takes his bike and rides into the night, desperately trying to outrun his thoughts. Tears roll down his face as the empty highway disappears beneath him. Suddenly, a girl crosses the road and narrowly avoids his bike. She calls him \"blind,\" and something inside him finally snaps.",
          "Adarsh stops, confronts her and releases months of frustration in a furious outburst before throwing his helmet onto the road. But moments later, his anger collapses into exhaustion. Sitting alone on the roadside, he quietly apologizes. Instead of leaving, the girl sits beside him"
        ],
        reflection: "Anger was only the surface; underneath it was someone desperately asking to be understood.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "I'm Here",
        paragraphs: [
          "The girl gently runs her fingers through his hair and asks, \"Hey... everything okay?\" Adarsh refuses to talk, but she doesn't force him. When he tries to leave, she simply hugs him from the side and whispers, \"You can share with me.\" Something inside him breaks. His tears return as he finally admits, \"Koi kisika nahi hota... jise hum apna mante hain, woh bhi nahi.\" She holds him tighter, gives him water and calmly tells him to breathe. Then she asks the simplest question nobody had asked him that night: \"Have you eaten anything?\" She takes him to a small cozy restaurant nearby and stays beside him until he finally feels safe."
        ],
        reflection: "She didn't solve his problems; she simply refused to let him face them alone.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Emotional Cushion",
        paragraphs: [
          "Her name is revealed as Anaya, a Pahadi girl from Makandi, Uttarakhand, who is new to the city. What begins as one unexpected night becomes a friendship built almost entirely on comfort. Whenever Adarsh feels overwhelmed, she doesn't demand explanations. Sometimes she simply hugs him. Sometimes they sit together in silence.",
          "On difficult nights, she lets him rest beside her while gently tapping his back until his thoughts become quiet. For someone who had spent years searching for emotional security, her presence feels strangely familiar. Adarsh slowly realizes that healing doesn't always arrive through advice. Sometimes it arrives through someone's quiet decision to stay.",
        ],
        reflection: "He wasn't looking for love anymore; he was simply grateful someone stayed.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "Just The Beginning",
        paragraphs: [
          "Their friendship grows deeper with every passing day. One night, Adarsh lies beside Anaya, holding her gently around the waist while she softly massages his head and taps his back. Neither speaks. There is nothing left to explain. For the first time in a long while, Adarsh falls asleep without fighting his thoughts.",
          "Anaya has become the emotional cushion he never knew he needed—the person who makes silence feel safe. But neither of them realizes that this quiet friendship is slowly becoming something much deeper. And somewhere between comfort, trust and countless unspoken moments, a new chapter of their lives is already beginning."
        ],
        reflection: "Some relationships don't begin with love; they begin with the feeling of finally being safe.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
    ],
    closingQuote: "Some bonds are decided long before either side realizes it.",
  },
  {
    no: "06",
    title: "The Last Step Before the Fall",
    tagline: "A quiet afternoon becomes a desperate fight against time, fear, and a deadly waterfall.",
    tags: ["Rescue", "Courage"],
    readTime: "10 min read",
    image:
      "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1400&q=80",
    heroQuote: ["One fall.,", "One stranger. One impossible rescue."],
    chapters: [
      {
        title: "The Girl by the Waterfall",
        paragraphs: [
          "The waterfall was a breathtaking attraction, but beneath its beauty was a terrifying force—a towering wall of water crashing into a deep, turbulent gorge. Near the entrance, Meera ran a small street-food cart selling tea, corn, and noodles. That afternoon, three men approached her, demanding money and claiming the area belonged to them. When she refused, one grabbed her cart and threatened to destroy it.",
          "The argument grew louder. Then he shoved her. Meera stumbled onto the wet stone beside the waterfall. For one terrifying second, she tried to regain her balance. Then the stone gave way. Her scream vanished beneath the deafening roar as she fell over the edge, disappearing toward the violent water far below.",
        ],
        reflection: "Sometimes, danger arrives quietly—until one wrong step changes everything.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Jump",
        paragraphs: [
          "Adarsh had been photographing the waterfall when he noticed the commotion. He was too far away to understand the argument, but he saw Meera disappear over the edge. People began shouting and calling for help. Looking down, he saw her being dragged through the churning water toward a narrow channel beneath the falls. Without thinking about the terrifying height, jagged rocks, or freezing current, he jumped. The impact knocked the air from his lungs. He surfaced several metres away and fought toward her. \"Look at me! Don't let go!\" he shouted, grabbing her wrist. Another wave tore them apart, but he caught her again and pushed against the rocks.",
          "Above them, tourists watched helplessly. The waterfall had become a roaring wall of white water, and the two figures beneath it were slowly disappearing from view."
        ],
        reflection: "He didn't know her name yet, but he knew he couldn't let her disappear.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "Thirty Minutes Beneath the Falls",
        paragraphs: [
          "Adarsh tried guiding Meera toward calmer water, but every attempt was met by another powerful current. Her ankle was injured, and she could barely move. Finally, he found a narrow ledge behind the falling water—slippery, freezing, and barely large enough for both of them. \"I can't do this,\" Meera whispered. \"You can. Just keep breathing,\" Adarsh replied. Above them, rescuers lowered ropes, but the spray made it difficult to see.",
          "The current repeatedly dragged Adarsh away from the ledge. Minutes became half an hour. His arms grew numb, his chest burned, and his legs trembled. When Meera lost her grip, he caught her just before she was swept into the deeper channel, striking his shoulder against the rocks. After nearly forty minutes, a rescue rope finally reached them.",
          "Adarsh secured Meera first and watched rescuers pull her upward. Only then did he allow them to guide him out. He collapsed onto the wet ground, gasping for air. Meera was unconscious, but alive."
        ],
        reflection: "Courage isn't the absence of fear; sometimes it's holding on while everything hurts.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Truth Behind the Fall",
        paragraphs: [
          "At the hospital, Adarsh was treated for bruises, a deep shoulder cut, and severe exhaustion. Meanwhile, police collected videos showing the three men threatening Meera, including the moment she was pushed. The men had disappeared, but the search continued. When Meera regained consciousness, her first question was, \"Where is the man who jumped?\" She insisted on meeting Adarsh. \"You saved my life,\" she said, her ankle wrapped in a bandage. He smiled. \"You scared everyone enough for one lifetime.\" She explained that the men had been threatening her for weeks, demanding money and destroying her supplies whenever she refused. She had been afraid to report them. Adarsh listened quietly, then said, \"You don't have to face them alone anymore.\" Outside, police received a new lead: a tourist had captured the men's vehicle number. The search was finally becoming a case.",
        ],
        reflection: "Saving someone from the water was only the beginning; helping them feel safe was the real rescue.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
      {
        title: "The Last Step Before the Fall",
        paragraphs: [
          "Two days later, police found the three men hiding near the highway. At the station, Meera stood behind the officers, still wearing a support brace. The men denied everything, but the recordings and witness statements exposed their extortion racket.",
          "Meera's cart had been their latest target. All three were arrested, and police began investigating their other victims. After Meera gave her statement, she found Adarsh waiting outside. \"You didn't have to come,\" she said. \"I know. But I wanted to.\" Weeks later, Meera returned to the waterfall. Her cart had been repaired, with a new sign: \"Meera's Corner — Tea, Corn & Courage.\" Adarsh arrived carrying a camera. \"You came back,\" she smiled. \"I still haven't taken that photograph,\" he said, pointing toward the enormous falls. She handed him tea. Watching the water, she whispered, \"That day, I thought my life was ending.\" Adarsh looked at her. \"And now?\" She smiled. \"Now I think it was changing.\" He photographed Meera beside her cart, sunlight falling across her face. The rescue had ended weeks ago. But the friendship that began beneath the falls was only just beginning."
        ],
        reflection: "Some rescues end at the shore; the rarest ones continue long after the water is gone.",
        image:
          "https://images.unsplash.com/photo-1756639292737-f2c89a3ab5bb?auto=format&fit=crop&w=1000&q=80",
      },
    ]
  },
  {
  no: "02",
  title: "The Journey Beyond the Mountains",
  tagline:
    "He went looking for Shiva in the mountains. He returned having found himself.",
  tags: ["Spiritual", "Survival", "Adventure", "Mystery"],
  readTime: "18 min read",
  image:
    "",
  heroQuote: ["I went looking for God. I found myself instead."],

  chapters: [
    {
      title: "The Billionaire Who Still Felt Empty",
      paragraphs: [
        "Adarsh had everything most people could only dream of—a billion-dollar empire, international businesses, a private jet and a life surrounded by luxury. Yet somewhere inside, he still carried the pain of his broken relationship. While returning from Russia after closing a massive international deal, he found himself thinking about the past, especially the time he had visited Amarnath hoping to experience the divine ice formation of Shiva but returned without getting the darshan. Soon after coming home, he discovered his girlfriend's betrayal, and the memory had remained buried inside him ever since.",
        "Lost in his thoughts, Adarsh suddenly heard the pilot ask him to look toward the left side of the aircraft. Below them stretched the enormous snow-covered mountains surrounding the Amarnath region. The sight immediately brought back his childhood memories and the unfinished desire he had carried for years. But before he could say anything, the aircraft was violently struck by something. The plane shook, alarms began ringing and the pilot desperately fought to regain control."
      ],
      reflection:
        "Sometimes the life you built can disappear in a single moment, leaving you alone with what truly matters.",
      image: ""
    },

    {
      title: "The Fall",
      paragraphs: [
        "The pilot managed to stabilize the aircraft temporarily, but the plane continued losing altitude toward the mountains. Through the window, Adarsh noticed the frozen landscape and the waters of Sheshnag Lake below. The pilot warned him that a crash was almost unavoidable. With the aircraft dangerously close to the ground, Adarsh made an impossible decision. He opened the emergency exit and jumped.",
        "The fall lasted only moments, but the impact with the freezing waters of Sheshnag Lake knocked him unconscious. When Adarsh finally opened his eyes, his body was numb, his vision was blurred and the cold was becoming unbearable. Far across the mountains, black smoke rose into the sky from the crashed aircraft. He realized that he was completely alone, with no immediate rescue, no communication and no idea whether anyone else had survived."
      ],
      reflection:
        "Sometimes survival begins the moment you realize there is nobody left to save you.",
      image: ""
    },

    {
      title: "The Forbidden Winter",
      paragraphs: [
        "After struggling through the snow, Adarsh slowly understood where he was. He had landed somewhere along the Pahalgam-to-Amarnath route, but the realization brought another problem—the pilgrimage season was over. There were no crowds, no shops, no ponies and no normal support systems. The entire route was buried beneath winter snow, leaving only enormous mountains, frozen rivers and dangerous wilderness.",
        "His first instinct was to find a way toward Chandanwari and escape the region. But while standing beneath the mountains, his childhood memories returned. He remembered how badly he had wanted to see Shiva's ice formation during his earlier visit and how he had returned without getting the darshan. Looking toward the mountains, Adarsh made a decision that even he couldn't explain. He would continue toward Amarnath, no matter how dangerous the journey became."
      ],
      reflection:
        "When the destination becomes more important than comfort, even fear starts losing its power.",
      image: ""
    },

    {
      title: "The First Night",
      paragraphs: [
        "While searching for shelter, Adarsh discovered a ruined tin structure that was barely standing. It was enough to protect him from some of the freezing wind, so he decided to spend the night there. But without a proper blanket, heating system or adequate food, the temperature quickly became unbearable. His body shook uncontrollably and sleep became almost impossible.",
        "The billionaire who once slept inside luxury hotels now spent the night curled up on a cold floor inside a ruined shelter, listening to the violent mountain wind outside. For the first time, his wealth meant absolutely nothing. When morning finally arrived, Adarsh forced himself to stand, tightened his backpack and started walking again. His body was exhausted, but something inside him had become strangely determined."
      ],
      reflection:
        "The mountains had taken away his comfort, but they were slowly revealing his strength.",
      image: ""
    },

    {
      title: "Through the White Hell",
      paragraphs: [
        "Adarsh continued deeper into the mountains, crossing steep cliffs, frozen pathways and enormous stretches of untouched snow. He climbed toward Ganesh Top and realized just how isolated he had become. To keep himself warm, he sometimes continued trekking even after sunset, using movement to fight the freezing temperature. But the mountains became increasingly dangerous as heavy snowfall, avalanches and landslides repeatedly blocked his route.",
        "His food and water were slowly disappearing, while every step became more painful. Several times he nearly lost his balance on icy slopes, but he kept moving. He no longer thought about money, business or his failed relationship. His entire world had become one destination—the Amarnath Cave. Whenever exhaustion told him to stop, he remembered the little boy who had once returned without seeing Shiva and took another step."
      ],
      reflection:
        "When everything unnecessary disappears, one purpose can become powerful enough to keep a person alive.",
      image: ""
    },

    {
      title: "Panchtarni",
      paragraphs: [
        "After almost two days of brutal trekking, Adarsh finally reached Panchtarni. There he discovered a few abandoned army shelters that offered some protection from the freezing wind. He sat down, removed his boots with difficulty and saw how badly his feet had swollen. He had barely taken proper care of himself for days, and hunger, thirst and exhaustion were now affecting every part of his body.",
        "For the first time, Adarsh accepted that he might actually die in these mountains. Yet instead of turning back, he quietly accepted whatever fate awaited him. If his journey was going to end, he wanted to reach the place he had been searching for all his life. The next morning, despite his damaged feet and exhausted body, he stood up and began the final stretch toward Amarnath."
      ],
      reflection:
        "Sometimes acceptance doesn't mean giving up; it means becoming fearless about whatever comes next.",
      image: ""
    },

    {
      title: "The Cave",
      paragraphs: [
        "The final stretch was the hardest part of the journey. Adarsh's feet were swollen, his body was severely fatigued and every step felt like it could be his last. Then, through the mountains, he finally saw the great Amarnath Cave. For a moment he simply stood there, unable to believe that he had actually reached it. His exhaustion seemed to disappear and he started moving faster, stumbling several times but refusing to stop.",
        "Before entering, Adarsh performed a ritual cleansing in the freezing water despite the unbearable temperature. He then prepared himself and climbed the final steps toward the sacred cave. The flowers he had collected from the mountains were still in his hands. When he finally saw the divine ice formation of Shiva, the flowers slipped from his fingers and Adarsh collapsed on the ground. He began crying uncontrollably, overwhelmed by five days of suffering, faith, memories and the feeling that he had finally reached the place he had been searching for."
      ],
      reflection:
        "After walking through darkness for days, sometimes one moment of light is enough to make every wound feel worth it.",
      image: ""
    },

    {
      title: "Five Days",
      paragraphs: [
        "Adarsh did not leave the cave immediately. One day became two, then three, and eventually five days passed. Completely separated from his businesses, wealth and ordinary life, he finally had nothing left except his thoughts and his faith. He spoke silently about his childhood, his failures, his relationship, his loneliness and every question he had carried for years. He cried, meditated and spent hours simply sitting in silence.",
        "Something inside him gradually changed. For the first time, Adarsh stopped demanding answers from life. He simply felt peaceful. One night, while sleeping, he dreamed of Shiva's feet and woke up with tears in his eyes. He noticed a small amount of melted ice water touching his face and interpreted it as a deeply personal gesture of grace. Adarsh folded his hands, thanked Shiva and finally decided that it was time to return."
      ],
      reflection:
        "He came to the mountains searching for a divine answer and found peace without needing one.",
      image: ""
    },

    {
      title: "The Journey Back",
      paragraphs: [
        "The journey toward Baltal proved almost as dangerous as the journey toward the cave. Heavy snowfall had changed the landscape, while avalanches and landslides made several sections extremely difficult to cross. Adarsh was physically exhausted, but mentally he was completely different from the man who had entered the mountains. He no longer fought every obstacle with anger. He observed the mountain, waited when necessary and moved when the conditions allowed him to.",
        "After nearly two more days of trekking, Adarsh finally saw the Baltal camp from a great distance. The army personnel could barely identify him against the enormous white mountains. He continued walking for hours, stumbling repeatedly as his strength disappeared. After almost eight hours of continuous movement, he finally reached within a short distance of the army camp and collapsed into the snow."
      ],
      reflection:
        "The return journey proved that the person who left the mountain was no longer the same person who entered it.",
      image: ""
    },

    {
      title: "The Man Who Came Back",
      paragraphs: [
        "Adarsh woke up inside an army medical shelter and slowly realized that he had been rescued. The army personnel recognized him almost immediately because he was one of India's most well-known billionaires. They explained that rescue teams had investigated the aircraft crash and discovered the bodies of the pilot and airhostess, along with evidence that someone had survived and travelled through the mountains.",
        "The rescue teams had found Adarsh's abandoned belongings, footprints, temporary shelters and other traces that matched the route he described. His impossible journey was finally confirmed. But Adarsh didn't want publicity, interviews or attention. He simply asked the army personnel to keep his spiritual experience private and requested permission to return someday as an ordinary pilgrim.",
        "Months later, Adarsh's businesses, wealth and luxurious lifestyle remained exactly where they were, but he had changed completely. He began practicing yoga and meditation, became calmer and stopped desperately chasing people and things that no longer belonged in his life. Whenever someone asked him what really happened during that mysterious winter journey, he simply smiled and said, \"Main Bhagwan ko dhoondhne gaya tha... pata chala, mujhe khud ko dhoondhna tha.\""
      ],
      reflection:
        "The greatest journey wasn't the one across the mountains. It was the journey back to himself.",
      image: ""
    }
  ],

  closingQuote:
    "Sometimes life destroys the path you planned so you can finally discover the path you were meant to walk."
}
];

export const stories = rawStories.map(withStoryImages);

export function getStoryByNo(no) {
  return stories.find((story) => story.no === no);
}

export function getAdjacentStories(no) {
  const index = stories.findIndex((story) => story.no === no);
  const prev = stories[(index - 1 + stories.length) % stories.length];
  const next = stories[(index + 1) % stories.length];
  return { prev, next };
}
