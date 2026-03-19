import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.userChoice.deleteMany();
  await prisma.userProgress.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.choice.deleteMany();
  await prisma.clip.deleteMany();
  await prisma.episode.deleteMany();
  await prisma.story.deleteMany();
  await prisma.user.deleteMany();

  const demoUser = await prisma.user.create({
    data: {
      id: "demo-user",
      name: "Priya Sharma",
      email: "priya@example.com",
      avatarUrl: "/avatars/default.jpg",
    },
  });

  // ========== INTERACTIVE STORIES ==========

  const interactiveStory1 = await prisma.story.create({
    data: {
      id: "story-interactive-1",
      title: "The Last Letter",
      description:
        "Aanya finds a mysterious letter from a stranger that changes her life. Every choice she makes leads to a different destiny. Will she follow her heart or play it safe?",
      coverImage: "/api/placeholder/covers/last-letter.svg",
      bannerImage: "/api/placeholder/banners/last-letter.svg",
      type: "INTERACTIVE",
      genre: "ROMANCE",
      totalEpisodes: 10,
      rating: 4.7,
      views: 125000,
      featured: true,
    },
  });

  const interactiveStory2 = await prisma.story.create({
    data: {
      id: "story-interactive-2",
      title: "Midnight Shadows",
      description:
        "When Vikram inherits his grandfather's mansion, he discovers it holds dark secrets. Your choices determine if he survives the night or uncovers the truth behind the shadows.",
      coverImage: "/api/placeholder/covers/midnight-shadows.svg",
      bannerImage: "/api/placeholder/banners/midnight-shadows.svg",
      type: "INTERACTIVE",
      genre: "THRILLER",
      totalEpisodes: 12,
      rating: 4.5,
      views: 98000,
      featured: true,
    },
  });

  const interactiveStory3 = await prisma.story.create({
    data: {
      id: "story-interactive-3",
      title: "Campus Chaos",
      description:
        "Riya's first day at Delhi University goes hilariously wrong. Help her navigate college life, friendships, and a secret crush through a series of funny choices.",
      coverImage: "/api/placeholder/covers/campus-chaos.svg",
      bannerImage: "/api/placeholder/banners/campus-chaos.svg",
      type: "INTERACTIVE",
      genre: "COMEDY",
      totalEpisodes: 10,
      rating: 4.3,
      views: 76000,
      featured: false,
    },
  });

  const interactiveStory4 = await prisma.story.create({
    data: {
      id: "story-interactive-4",
      title: "Broken Strings",
      description:
        "Meera is a classical singer torn between two worlds - tradition and modernity. Each choice shapes her musical journey and the relationships that define her.",
      coverImage: "/api/placeholder/covers/broken-strings.svg",
      bannerImage: "/api/placeholder/banners/broken-strings.svg",
      type: "INTERACTIVE",
      genre: "DRAMA",
      totalEpisodes: 11,
      rating: 4.6,
      views: 112000,
      featured: true,
    },
  });

  // ========== STANDARD STORIES ==========

  const standardStory1 = await prisma.story.create({
    data: {
      id: "story-standard-1",
      title: "Dil Ki Raahein",
      description:
        "A sweeping tale of love that transcends boundaries. When Kabir meets Zara at a wedding, their worlds collide in the most beautiful way. But family expectations and cultural differences threaten to tear them apart.",
      coverImage: "/api/placeholder/covers/dil-ki-raahein-romance.svg",
      bannerImage: "/api/placeholder/banners/dil-ki-raahein-romance.svg",
      type: "STANDARD",
      genre: "ROMANCE",
      totalEpisodes: 25,
      rating: 4.8,
      views: 340000,
      featured: true,
    },
  });

  const standardStory2 = await prisma.story.create({
    data: {
      id: "story-standard-2",
      title: "The Silent Witness",
      description:
        "Inspector Arjun Mehra investigates a series of connected murders in Mumbai. Each victim holds a piece of a larger puzzle that leads to a conspiracy that goes deeper than anyone imagined.",
      coverImage: "/api/placeholder/covers/silent-witness-thriller.svg",
      bannerImage: "/api/placeholder/banners/silent-witness-thriller.svg",
      type: "STANDARD",
      genre: "THRILLER",
      totalEpisodes: 20,
      rating: 4.9,
      views: 520000,
      featured: true,
    },
  });

  const standardStory3 = await prisma.story.create({
    data: {
      id: "story-standard-3",
      title: "Ghar Waapsi",
      description:
        "After 10 years in America, Siddharth returns to his small town in Rajasthan. What follows is a heartwarming and dramatic journey of reconnecting with family, old friends, and himself.",
      coverImage: "/api/placeholder/covers/ghar-waapsi-drama.svg",
      bannerImage: "/api/placeholder/banners/ghar-waapsi-drama.svg",
      type: "STANDARD",
      genre: "DRAMA",
      totalEpisodes: 30,
      rating: 4.4,
      views: 215000,
      featured: false,
    },
  });

  const standardStory4 = await prisma.story.create({
    data: {
      id: "story-standard-4",
      title: "Shaadi Ke Side Effects",
      description:
        "Follow the misadventures of newlyweds Bunty and Pinky as they navigate married life, in-laws, and everything in between. A laugh-out-loud comedy series.",
      coverImage: "/api/placeholder/covers/shaadi-side-effects-comedy.svg",
      bannerImage: "/api/placeholder/banners/shaadi-side-effects-comedy.svg",
      type: "STANDARD",
      genre: "COMEDY",
      totalEpisodes: 22,
      rating: 4.2,
      views: 180000,
      featured: false,
    },
  });

  const standardStory5 = await prisma.story.create({
    data: {
      id: "story-standard-5",
      title: "Tangled Hearts",
      description:
        "Three best friends in Bangalore navigate love, heartbreak, and career chaos in their late twenties. A modern love story that will make you laugh and cry.",
      coverImage: "/api/placeholder/covers/tangled-hearts-romance.svg",
      bannerImage: "/api/placeholder/banners/tangled-hearts-romance.svg",
      type: "STANDARD",
      genre: "ROMANCE",
      totalEpisodes: 24,
      rating: 4.5,
      views: 290000,
      featured: false,
    },
  });

  const standardStory6 = await prisma.story.create({
    data: {
      id: "story-standard-6",
      title: "Code Red",
      description:
        "A cyber security expert stumbles upon a plot that could bring down India's financial system. With only 48 hours, she must decode the conspiracy before it's too late.",
      coverImage: "/api/placeholder/covers/code-red-thriller.svg",
      bannerImage: "/api/placeholder/banners/code-red-thriller.svg",
      type: "STANDARD",
      genre: "THRILLER",
      totalEpisodes: 18,
      rating: 4.6,
      views: 195000,
      featured: false,
    },
  });

  // ========== EPISODES AND CLIPS FOR INTERACTIVE STORY 1 ==========

  const episodeTitles = [
    "The Discovery",
    "A Stranger's Words",
    "Crossroads",
    "The Meeting",
    "Hidden Truths",
    "Point of No Return",
    "Echoes of the Past",
    "The Confession",
    "Unraveling",
    "The Final Choice",
  ];

  for (let epNum = 1; epNum <= 10; epNum++) {
    const episode = await prisma.episode.create({
      data: {
        storyId: interactiveStory1.id,
        episodeNumber: epNum,
        title: episodeTitles[epNum - 1],
        description: `Episode ${epNum} of The Last Letter`,
        thumbnailUrl: `/thumbnails/last-letter-ep${epNum}.jpg`,
      },
    });

    if (epNum >= 2) {
      // First 2 clips vary based on previous choice
      for (const path of ["A", "B"]) {
        await prisma.clip.create({
          data: {
            episodeId: episode.id,
            clipNumber: 1,
            videoUrl: `/videos/last-letter/ep${epNum}/clip1-${path.toLowerCase()}.mp4`,
            thumbnailUrl: `/thumbnails/last-letter-ep${epNum}-clip1-${path.toLowerCase()}.jpg`,
            duration: 6.0,
            choicePath: path,
          },
        });
        await prisma.clip.create({
          data: {
            episodeId: episode.id,
            clipNumber: 2,
            videoUrl: `/videos/last-letter/ep${epNum}/clip2-${path.toLowerCase()}.mp4`,
            thumbnailUrl: `/thumbnails/last-letter-ep${epNum}-clip2-${path.toLowerCase()}.jpg`,
            duration: 6.0,
            choicePath: path,
          },
        });
      }
      // Clips 3-10 are shared
      for (let clipNum = 3; clipNum <= 10; clipNum++) {
        await prisma.clip.create({
          data: {
            episodeId: episode.id,
            clipNumber: clipNum,
            videoUrl: `/videos/last-letter/ep${epNum}/clip${clipNum}.mp4`,
            thumbnailUrl: `/thumbnails/last-letter-ep${epNum}-clip${clipNum}.jpg`,
            duration: 6.0,
            choicePath: null,
          },
        });
      }
    } else {
      // Episode 1: all 10 clips shared
      for (let clipNum = 1; clipNum <= 10; clipNum++) {
        await prisma.clip.create({
          data: {
            episodeId: episode.id,
            clipNumber: clipNum,
            videoUrl: `/videos/last-letter/ep${epNum}/clip${clipNum}.mp4`,
            thumbnailUrl: `/thumbnails/last-letter-ep${epNum}-clip${clipNum}.jpg`,
            duration: 6.0,
            choicePath: null,
          },
        });
      }
    }

    // Choices at end of each episode (except last)
    if (epNum < 10) {
      const choiceOptions: [string, string][] = [
        ["Open the letter", "Ignore the letter"],
        ["Meet the stranger", "Tell a friend first"],
        ["Follow your heart", "Be practical"],
        ["Confront the truth", "Keep the secret"],
        ["Trust Arjun", "Trust Nisha"],
        ["Take the risk", "Play it safe"],
        ["Forgive the past", "Hold your ground"],
        ["Say what you feel", "Stay silent"],
        ["Choose love", "Choose yourself"],
      ];
      await prisma.choice.create({
        data: {
          episodeId: episode.id,
          optionA: choiceOptions[epNum - 1][0],
          optionB: choiceOptions[epNum - 1][1],
          descriptionA: `Continue by choosing: ${choiceOptions[epNum - 1][0]}`,
          descriptionB: `Continue by choosing: ${choiceOptions[epNum - 1][1]}`,
        },
      });
    }
  }

  // ========== EPISODES FOR STANDARD STORY 1 (Dil Ki Raahein) ==========

  const standardEpTitles = [
    "The Wedding",
    "First Impressions",
    "A Chance Encounter",
    "Shared Secrets",
    "Cultural Clash",
    "The Festival",
    "Growing Closer",
    "Family Matters",
    "The Confrontation",
    "Miles Apart",
    "Unexpected Allies",
    "The Phone Call",
    "A New Beginning",
    "Old Wounds",
    "The Promise",
    "Breaking Free",
    "Coming Home",
    "The Revelation",
    "Standing Together",
    "A Fork in the Road",
    "Reconciliation",
    "The Proposal",
    "Family Blessing",
    "The Big Day",
    "Forever After",
  ];

  for (let epNum = 1; epNum <= 25; epNum++) {
    const episode = await prisma.episode.create({
      data: {
        storyId: standardStory1.id,
        episodeNumber: epNum,
        title: standardEpTitles[epNum - 1],
        description: `Episode ${epNum} of Dil Ki Raahein`,
        thumbnailUrl: `/thumbnails/dil-ki-raahein-ep${epNum}.jpg`,
      },
    });

    for (let clipNum = 1; clipNum <= 10; clipNum++) {
      await prisma.clip.create({
        data: {
          episodeId: episode.id,
          clipNumber: clipNum,
          videoUrl: `/videos/dil-ki-raahein/ep${epNum}/clip${clipNum}.mp4`,
          thumbnailUrl: `/thumbnails/dil-ki-raahein-ep${epNum}-clip${clipNum}.jpg`,
          duration: 6.0,
          choicePath: null,
        },
      });
    }
  }

  // ========== EPISODES FOR INTERACTIVE STORY 2 (Midnight Shadows) ==========

  const midnightEpTitles = [
    "The Inheritance",
    "Arrival",
    "Strange Noises",
    "The Locked Room",
    "Family Portrait",
    "The Diary",
    "Midnight Visit",
    "The Secret Passage",
    "Ghosts of the Past",
    "The Betrayal",
    "Final Confrontation",
    "The Truth Revealed",
  ];

  for (let epNum = 1; epNum <= 12; epNum++) {
    const episode = await prisma.episode.create({
      data: {
        storyId: interactiveStory2.id,
        episodeNumber: epNum,
        title: midnightEpTitles[epNum - 1],
        description: `Episode ${epNum} of Midnight Shadows`,
        thumbnailUrl: `/thumbnails/midnight-shadows-ep${epNum}.jpg`,
      },
    });

    if (epNum >= 2) {
      for (const path of ["A", "B"]) {
        await prisma.clip.create({
          data: {
            episodeId: episode.id,
            clipNumber: 1,
            videoUrl: `/videos/midnight-shadows/ep${epNum}/clip1-${path.toLowerCase()}.mp4`,
            duration: 6.0,
            choicePath: path,
          },
        });
        await prisma.clip.create({
          data: {
            episodeId: episode.id,
            clipNumber: 2,
            videoUrl: `/videos/midnight-shadows/ep${epNum}/clip2-${path.toLowerCase()}.mp4`,
            duration: 6.0,
            choicePath: path,
          },
        });
      }
      for (let clipNum = 3; clipNum <= 10; clipNum++) {
        await prisma.clip.create({
          data: {
            episodeId: episode.id,
            clipNumber: clipNum,
            videoUrl: `/videos/midnight-shadows/ep${epNum}/clip${clipNum}.mp4`,
            duration: 6.0,
            choicePath: null,
          },
        });
      }
    } else {
      for (let clipNum = 1; clipNum <= 10; clipNum++) {
        await prisma.clip.create({
          data: {
            episodeId: episode.id,
            clipNumber: clipNum,
            videoUrl: `/videos/midnight-shadows/ep${epNum}/clip${clipNum}.mp4`,
            duration: 6.0,
            choicePath: null,
          },
        });
      }
    }

    if (epNum < 12) {
      const thrillerChoices: [string, string][] = [
        ["Enter the mansion", "Wait until morning"],
        ["Investigate the noise", "Lock the door"],
        ["Open the locked room", "Call for help"],
        ["Read the diary", "Burn it"],
        ["Explore the basement", "Go upstairs"],
        ["Follow the shadow", "Hide"],
        ["Trust the caretaker", "Investigate alone"],
        ["Enter the passage", "Seal it shut"],
        ["Confront the ghost", "Run away"],
        ["Reveal the truth", "Keep it buried"],
        ["Fight back", "Negotiate"],
      ];
      await prisma.choice.create({
        data: {
          episodeId: episode.id,
          optionA: thrillerChoices[epNum - 1][0],
          optionB: thrillerChoices[epNum - 1][1],
          descriptionA: `Choose: ${thrillerChoices[epNum - 1][0]}`,
          descriptionB: `Choose: ${thrillerChoices[epNum - 1][1]}`,
        },
      });
    }
  }

  // Add a few episodes for other stories
  const otherStories = [
    { story: standardStory2, count: 20, prefix: "silent-witness" },
    { story: standardStory3, count: 30, prefix: "ghar-waapsi" },
    { story: standardStory4, count: 22, prefix: "shaadi-side-effects" },
    { story: standardStory5, count: 24, prefix: "tangled-hearts" },
    { story: standardStory6, count: 18, prefix: "code-red" },
    { story: interactiveStory3, count: 10, prefix: "campus-chaos" },
    { story: interactiveStory4, count: 11, prefix: "broken-strings" },
  ];

  for (const { story, count, prefix } of otherStories) {
    for (let epNum = 1; epNum <= count; epNum++) {
      const episode = await prisma.episode.create({
        data: {
          storyId: story.id,
          episodeNumber: epNum,
          title: `Episode ${epNum}`,
          description: `Episode ${epNum} of ${story.title}`,
          thumbnailUrl: `/thumbnails/${prefix}-ep${epNum}.jpg`,
        },
      });

      if (story.type === "INTERACTIVE" && epNum >= 2) {
        for (const path of ["A", "B"]) {
          await prisma.clip.create({
            data: {
              episodeId: episode.id,
              clipNumber: 1,
              videoUrl: `/videos/${prefix}/ep${epNum}/clip1-${path.toLowerCase()}.mp4`,
              duration: 6.0,
              choicePath: path,
            },
          });
          await prisma.clip.create({
            data: {
              episodeId: episode.id,
              clipNumber: 2,
              videoUrl: `/videos/${prefix}/ep${epNum}/clip2-${path.toLowerCase()}.mp4`,
              duration: 6.0,
              choicePath: path,
            },
          });
        }
        for (let clipNum = 3; clipNum <= 10; clipNum++) {
          await prisma.clip.create({
            data: {
              episodeId: episode.id,
              clipNumber: clipNum,
              videoUrl: `/videos/${prefix}/ep${epNum}/clip${clipNum}.mp4`,
              duration: 6.0,
              choicePath: null,
            },
          });
        }
      } else {
        for (let clipNum = 1; clipNum <= 10; clipNum++) {
          await prisma.clip.create({
            data: {
              episodeId: episode.id,
              clipNumber: clipNum,
              videoUrl: `/videos/${prefix}/ep${epNum}/clip${clipNum}.mp4`,
              duration: 6.0,
              choicePath: null,
            },
          });
        }
      }

      if (story.type === "INTERACTIVE" && epNum < count) {
        await prisma.choice.create({
          data: {
            episodeId: episode.id,
            optionA: "Option A",
            optionB: "Option B",
            descriptionA: "Take path A",
            descriptionB: "Take path B",
          },
        });
      }
    }
  }

  // Set up demo user progress
  await prisma.userProgress.create({
    data: {
      userId: demoUser.id,
      storyId: interactiveStory1.id,
      completedEpisodes: 1,
      unlockedUpTo: 2,
      hasPaid: false,
    },
  });

  await prisma.userProgress.create({
    data: {
      userId: demoUser.id,
      storyId: standardStory1.id,
      completedEpisodes: 2,
      unlockedUpTo: 2,
      hasPaid: false,
    },
  });

  console.log("Seed data created successfully!");
  console.log(`Created ${await prisma.story.count()} stories`);
  console.log(`Created ${await prisma.episode.count()} episodes`);
  console.log(`Created ${await prisma.clip.count()} clips`);
  console.log(`Created ${await prisma.choice.count()} choices`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
