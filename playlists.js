// Add a playlist by appending an object. A later date is shown higher on the home page.
// Add a song at the end of that playlist's entries. The page shows the last song first.
window.PLAYLISTS = [
  {
    "id": "october",
    "anchor": "rocktober",
    "title": "Rocktober 2026",
    "date": "2026-10-01",
    "links": [
      {
        "label": "YouTube Music",
        "url": "https://music.youtube.com/playlist?list=PLLJy1s9sqOxw"
      },
      {
        "label": "Spotify",
        "url": "https://open.spotify.com/playlist/1fyI3KQbOyoMoTEPIqYRqf"
      }
    ],
    "entries": [
      {
        "song": "The Skinwalker",
        "artist": "Noah Floersch",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/02/86/21/02862132-72aa-ce70-740d-64f3c29914b4/26CRGIM55140.rgb.jpg/300x300bb.jpg",
        "line": "A couple skinwalkers pick a fight with a couple deer hunters in the night- a flash of light from a rifle. A struggle for survival"
      },
      {
        "song": "Lotta True Crime",
        "artist": "Penelope Scott",
        "cover": "https://cdn-images.dzcdn.net/images/cover/fc74d503478f8817d79f19418e0a0345/500x500-000000-80-0-0.jpg",
        "line": "One of our young turned up last night, they found her body but not her eyes"
      },
      {
        "song": "Hey Chat",
        "artist": "bitbreaker & Levia",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/df/c2/a3/dfc2a318-a10b-6ab9-d8ab-fd7c8c64ea40/artwork.jpg/300x300bb.jpg",
        "line": "This is what I live for, sing me your praise as your blood spills to the floor. Now give me more."
      },
      {
        "song": "Choke",
        "artist": "I Don't Know How But They Found Me",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/80/ef/99/80ef992d-aa01-dcf1-718e-d436b477e73a/18CRGIM07981.rgb.jpg/300x300bb.jpg",
        "line": "Now shut your dirty mouth. If I could burn this town, I wouldn't hesitate to smile while you suffocate and die."
      },
      {
        "song": "Hotel California",
        "artist": "The Eagles",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/88/16/2c/88162c3d-46db-8321-61f3-3a47404cfe76/075596050920.jpg/300x300bb.jpg",
        "line": "In the master's chambers, they gathered for the feast. They stab it with their steely knives, but they just can't kill the beast"
      },
      {
        "song": "Turn the Lights Off",
        "artist": "Tally Hall",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c4/6c/a0/c46ca052-312a-dc05-bc77-a422e90907a4/859717270721_cover.jpg/300x300bb.jpg",
        "line": "Don't go in there, you'll become one. Freaky creatures, monster party. Eyes of yellow, scales and feathers, tails and tethers"
      },
      {
        "song": "FIRE!!!",
        "artist": "Jaime Paige & Vane Lily",
        "cover": "https://cdn-images.dzcdn.net/images/cover/1d7d65805af1c617ed0214133ba8b5dc/500x500-000000-80-0-0.jpg",
        "line": "This perfect little package, I can shove it down your throat. Pistol-whip 'til you submit, you'll look right at me as you choke."
      },
      {
        "song": "2 Bed, 2 Bath (and a Ghost)",
        "artist": "Bug Hunter",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/6a/9f/00/6a9f009f-dd6e-4c77-ddd1-1b087007e4a1/artwork.jpg/300x300bb.jpg",
        "line": "I hear footsteps on the stairs, they're getting louder and louder above me, they're stomping."
      },
      {
        "song": "Ghosting",
        "artist": "Mother Mother",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/17/0e/f9/170ef9de-00ac-21c6-d8de-d4ecb7755f21/060270082120.jpg/300x300bb.jpg",
        "line": "To leave your house and home unhaunted you dont need poltergeists for sidekicks. You dont need treats and you dont need tricks"
      },
      {
        "song": "I Can't Decide",
        "artist": "Scissor Sisters",
        "cover": "https://cdn-images.dzcdn.net/images/cover/7bde59f5a34a0d855a9b90986068925f/500x500-000000-80-0-0.jpg",
        "line": "I can't decide whether you should live or die. Oh, you'll probably go to heaven, please don't hang your head and cry."
      },
      {
        "song": "Under My Skin",
        "artist": "Jukebox The Ghost",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/cc/23/25/cc232592-df64-ecda-9d9d-775118ba852a/634457244221.jpg/300x300bb.jpg",
        "line": "I wish you were dead. I can fit two, I can fit two. I can fit two people under my skin."
      },
      {
        "song": "Hell's Comin' With Me",
        "artist": "Poor Man's Poison",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/ed/85/04/ed8504a9-4eed-0016-3fa9-0af35d9990c2/859735869174_cover.jpg/300x300bb.jpg",
        "line": "First there was fire, then there was smoke, then that preacher man was hanging by a rope."
      },
      {
        "song": "Never Be Alone",
        "artist": "Shadrow",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/61/03/e2/6103e245-1f23-de0a-0d3a-dc7e71ba32ed/79e44bcf-0eba-4040-8077-28e30145167b.jpg/300x300bb.jpg",
        "line": "They hide round the corners. You better peel your eyes and keep looking over your shoulder cause you'll never be alone again."
      },
      {
        "song": "Misery Meat",
        "artist": "Sodikken",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/09/ab/03/09ab0381-63e3-d224-b5b9-2ce0c2e92ab3/1963622131257_cover.jpg/300x300bb.jpg",
        "line": "As you open up my ribs, the blood flows out like a river. You strip my bones away as you indulge in my liver"
      },
      {
        "song": "Rip Out Your Eyes",
        "artist": "Marino",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/ec/0b/b6/ec0bb6fb-fe09-2ca7-1294-7c7248699f24/612891218954.jpg/300x300bb.jpg",
        "line": "I wanna rip out my eyes and put them in your perfect skull. And if your eyes aren't enough let's cut my veins and see the venom"
      },
      {
        "song": "Here Come The Cats",
        "artist": "Waitress",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/00/90/99/00909936-de7f-9750-d26d-640e77161f03/artwork.jpg/300x300bb.jpg",
        "line": "I can play dead. We can toss around all the knives in your head. Jesus will come back and He'll set us on fire."
      },
      {
        "song": "Fukouna Girl",
        "artist": "Stomach Book",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3b/87/f0/3b87f065-5a76-a1d4-cc34-e98220f154a9/cover_198666843564.jpg/300x300bb.jpg",
        "line": "The steel is kissing her head now, then the blood and saliva in her mouth. All the angels laughing down"
      },
      {
        "song": "Anybody Else",
        "artist": "Dom Fera",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/a4/fa/40/a4fa40ca-963a-4eb7-e61e-0230599e5ec6/859730777405_cover.jpg/300x300bb.jpg",
        "line": "And she said, I've been dead in your high school bed since you met me. She said, with friends like these, who needs anybody else?"
      },
      {
        "song": "In My Room",
        "artist": "Insane Clown Posse",
        "cover": "https://cdn-images.dzcdn.net/images/cover/d4a821eead5addaba4fdbead7cb2803c/500x500-000000-80-0-0.jpg",
        "line": "It's too bad she passed. But she comes to my room and we talk at night. She's demonic and bloody but she holds me tight"
      },
      {
        "song": "Butcher Vanity",
        "artist": "Flavor Foley",
        "cover": "https://cdn-images.dzcdn.net/images/cover/e13729a8e625b4330d592050c4898fa1/500x500-000000-80-0-0.jpg",
        "line": "Why would I desecrate a carcass? Why let the offal go to waste? It's love that guides my cleaver with such tenderness."
      },
      {
        "song": "Final Girl",
        "artist": "Graveyardguy",
        "cover": "https://cdn-images.dzcdn.net/images/cover/4b6a32776e9af3e0db0d2088cee6f6d6/500x500-000000-80-0-0.jpg",
        "line": "I keep on calling you babe. Why won't you answer me? There's just one thing that I want: your blood all over me"
      },
      {
        "song": "Cabinet Man",
        "artist": "Lemon Demon",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/93/a1/64/93a16459-94dc-811e-22b9-7008b3d10a98/859716702001_cover.jpg/300x300bb.jpg",
        "line": "I'm happy for years and years and only eating the occasional maintenance man, only driving a few kids to madness"
      },
      {
        "song": "Such Small Hands",
        "artist": "La Dispute",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/00/53/ed/0053edac-4fe3-92cf-b7d0-67f8d03f1aca/603111816739.png/300x300bb.jpg",
        "line": "I think you ought to stay away from here, there are ghosts in the walls, and they crawl through your ear"
      },
      {
        "song": "If This Tour Doesn't Kill You, I Will",
        "artist": "PUP",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d6/c5/8b/d6c58ba1-e9dd-a1d8-6e39-3dee78ce73d6/109690.jpg/300x300bb.jpg",
        "line": "Nothing will clean your filthy conscience, everything you do makes me wanna vomit and if this tour doesn't kill you buddy, I'm on it"
      },
      {
        "song": "n/A",
        "artist": "Bring me the Horizon",
        "cover": "https://cdn-images.dzcdn.net/images/cover/2eeb0c78e835db405d700a46aad90f4c/500x500-000000-80-0-0.jpg",
        "line": ", make love to a chainsaw. Wrap my drop-top 'round a lamp post- Not sure I'll be coming back this time"
      },
      {
        "song": "It's Almost Halloween",
        "artist": "Panic! At the Disco",
        "cover": "https://upload.wikimedia.org/wikipedia/en/c/ce/Panic%21_at_the_Disco_-_It%27s_Almost_Halloween_-_Fueled_by_Ramen_Soundcloud_cover_art.jpg",
        "line": "Everybody scream. There's a devil in the corner in candy apple red, dressed up like a fire burning through my head."
      },
      {
        "song": "Burn the Witch",
        "artist": "Radiohead",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b7/f2/5d/b7f25d91-4320-47c8-146a-6f84d5bc7e78/cover.jpg/300x300bb.jpg",
        "line": "Burn the witch. We know where you live. Red crosses on wooden doors. And if you float you burn."
      },
      {
        "song": "Re: Your Brains",
        "artist": "Jonathan Coulton",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music1/v4/ba/1e/8c/ba1e8c00-7c7d-a89a-9719-c2a5855c06b8/744626010325_cover.jpg/300x300bb.jpg",
        "line": "I understand why you folks might hesitate to submit to our demand, but here's an FYI: you're all gonna die screaming"
      },
      {
        "song": "Mary",
        "artist": "The Happy Fits",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2d/d9/f6/2dd9f6b3-49f9-1dad-d158-1bc8678cd89d/5056084793555.png/300x300bb.jpg",
        "line": "Mary's an animal, as sick as they come. Taste of a cannibal, on top of her tongue. She'll fill you with loving and drink out your blood"
      },
      {
        "song": "When You're Evil",
        "artist": "Voltaire",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/35/a0/1a/35a01a6e-7bb6-17e4-9472-7351559121ec/617026008325.jpg/300x300bb.jpg",
        "line": "And it's so easy when you're evil. This is the life, you see. The Devil tips his hat to me. I do it all because I'm evil."
      },
      {
        "song": "I Hold Your Hand in Mine",
        "artist": "Tom Lehrer",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6a/08/9e/6a089ec7-fbf6-0ac7-608c-b7f153f020f6/655466630737.jpg/300x300bb.jpg",
        "line": "The night you died, I cut it off. I really don't know why. For now each time I kiss it, I get bloodstains on my tie"
      }
    ]
  },
  {
    "id": "december",
    "title": "December",
    "date": "2026-12-01",
    "entries": [
      {
        "song": "It's Beginning to Look a Lot Like Christmas",
        "artist": "Perry Como",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/34/b8/2d/34b82deb-3da4-366e-0689-2c9a1a06ec53/196874823064.jpg/300x300bb.jpg",
        "line": "Take a look at the five and ten, it's glistening once again. With candy canes and silver lanes that glow"
      },
      {
        "song": "Big D Randy Christmas",
        "artist": "DigBar",
        "cover": "https://cdn-images.dzcdn.net/images/cover/793389e911692717d5a741bfa7031b7a/500x500-000000-80-0-0.jpg",
        "line": "He gon' come down through the chimney he slide. Then he going to stand right at my bedside. Then wake me up just by gripping my-"
      },
      {
        "song": "12 Days Of A Pop-Punk Christmas",
        "artist": "Punk Goes",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/bf/05/70/bf0570ec-d258-4fb9-99cb-9b5068cff9dd/17CRGIM03619.rgb.jpg/300x300bb.jpg",
        "line": "On the third day of Christmas, my true love gave to me: three Peace Teas, two snapback hats, and a pair of skinny khakis"
      },
      {
        "song": "The Night Santa Went Crazy",
        "artist": "\"Weird Al\" Yankovic",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/65/c4/c5/65c4c588-0fcd-fb3c-e1b0-5a685cb13040/dj.iydpynlx.jpg/300x300bb.jpg",
        "line": "Well, the workshop is gone now, he decided to bomb it. Everywhere you'll find pieces of Cupid and Comet."
      },
      {
        "song": "Please Don't Jump (It's Christmas)",
        "artist": "Dallon Weekes",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music71/v4/3d/d2/20/3dd220b9-beef-3480-fb6c-098b4cfaed56/859718928409_cover.jpg/300x300bb.jpg",
        "line": "I would talk you down. If you would answer your phone. Please, don't you dare jump. Don't you. 'Cause it's Christmas!"
      },
      {
        "song": "Grandma Got Run Over By A Reindeer",
        "artist": "Elmo & Patsy",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/7d/2c/9d/7d2c9d81-9111-b380-00a1-134571490134/dj.utyjfloe.jpg/300x300bb.jpg",
        "line": "At the scene of the attack, she had hoof prints on her forehead and incriminating Claus marks on her back."
      },
      {
        "song": "Mele Kalikimaka",
        "artist": "Bing Crosby",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/26/80/42/2680422a-bdcb-e02f-6f81-d7e338d9d7b4/24UMGIM92866.rgb.jpg/300x300bb.jpg",
        "line": "Here we know that Christmas will be green and bright- the sun to shine by day and all the stars at night. Mele Kalikimaka"
      },
      {
        "song": "Hot Chocolate",
        "artist": "Tom Hanks",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/c2/ed/2f/c2ed2f54-b593-16af-569d-4812d30a9756/s06.txmfdwfu.jpg/300x300bb.jpg",
        "line": "Never ever let it cool! Keep it cookin in the pot, Soon, ya got hot choc-o-lat! Hot! Hot! Hey, we got it! Hot! Hot!"
      },
      {
        "song": "Please Come Home for Christmas",
        "artist": "Eagles",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music2/v4/b7/b1/5a/b7b15a8e-bf61-11be-4a64-cde4904c5daa/603497214266.jpg/300x300bb.jpg",
        "line": "There'll be no more sorrow. No grief and pain. And I'll be happy once again."
      },
      {
        "song": "I Saw Mommy Kissing Santa Claus",
        "artist": "Jackson 5",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/89/c0/56/89c05699-ce9c-05f0-bda9-fcb090e27075/19UMGIM10617.rgb.jpg/300x300bb.jpg",
        "line": "'neath his beard so snowy white. Oh, what a laugh it would have been if daddy had only seen mommy kissing Santa Claus last night"
      },
      {
        "song": "What's This?",
        "artist": "Danny Elfman",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/26/5c/37/265c3733-e0a5-5758-6de0-f6a9f2a1ad6d/06PNDIM00838.rgb.jpg/300x300bb.jpg",
        "line": "There's frost on every window, oh, I can't believe my eyes. And in my bones I feel the warmth that's coming from inside"
      },
      {
        "song": "It Feels Like Christmas",
        "artist": "Fall Out Boy",
        "cover": "https://cdn-images.dzcdn.net/images/cover/0e0deecb98dfd7489c21abf3d9f6c0d7/500x500-000000-80-0-0.jpg",
        "line": "It's going home and getting warm by the fire. It's true, wherever you find love. It feels like Christmas"
      },
      {
        "song": "The Christmas Song",
        "artist": "Weezer",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/35/29/ed/3529ed55-359e-1a53-11d3-de8724d6ce8f/17UM1IM24942.rgb.jpg/300x300bb.jpg",
        "line": "...you would be here by my side. Warming my heart on this cold winter's night. Here I sit waiting beside the tree, all by myself"
      }
    ]
  }
];
