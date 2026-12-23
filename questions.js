/* Original Bible Jeopardy clue bank. 61 clues: 30 Round 1, 30 Round 2, 1 Final. */
(function (root) {
  "use strict";

  var QUESTIONS = {
    round1: [
      {
        name: "In the Beginning",
        clues: [
          {
            value: 200,
            clue: "On the first day of creation, God said, \"Let there be\" this, and there was.",
            answer: "What is light?",
            reference: "Genesis 1:3",
            note: "God separated the light from the darkness and called the light Day."
          },
          {
            value: 400,
            clue: "God formed the first man from the dust of the ground and breathed into his nostrils the breath of life.",
            answer: "Who is Adam?",
            reference: "Genesis 2:7",
            note: "The man became a living creature after the Lord God formed him from dust."
          },
          {
            value: 600,
            clue: "God set this in the cloud as the sign of His covenant never again to destroy all flesh by floodwaters.",
            answer: "What is the rainbow?",
            reference: "Genesis 9:13",
            note: "The bow in the cloud would remind God of the everlasting covenant with every living creature."
          },
          {
            value: 800,
            clue: "God tested Abraham by commanding him to offer this son as a burnt offering on a mountain in Moriah.",
            answer: "Who is Isaac?",
            reference: "Genesis 22:2",
            note: "The Lord provided a ram caught in a thicket so Isaac was not harmed."
          },
          {
            value: 1000,
            clue: "After wrestling until daybreak, Jacob was told he would no longer be called Jacob, but this new name.",
            answer: "What is Israel?",
            reference: "Genesis 32:28",
            note: "The name was given because Jacob had striven with God and with men and had prevailed."
          }
        ]
      },
      {
        name: "Exodus and Law",
        clues: [
          {
            value: 200,
            clue: "The angel of the Lord appeared to Moses in a flame of fire from the midst of this plant that was not consumed.",
            answer: "What is a bush?",
            reference: "Exodus 3:2",
            note: "Moses turned aside to see why the bush burned yet was not burned up."
          },
          {
            value: 400,
            clue: "Moses stretched out his hand, and the Lord drove back this sea so Israel crossed on dry ground.",
            answer: "What is the Red Sea?",
            reference: "Exodus 14:21",
            note: "The waters were divided, and the people of Israel went into the sea on dry ground."
          },
          {
            value: 600,
            clue: "On Mount Sinai the Lord gave Moses two tablets of the testimony, stone tablets written with the finger of God, containing these commands.",
            answer: "What are the Ten Commandments?",
            reference: "Exodus 31:18",
            note: "The tablets were the testimony the Lord gave Moses when He finished speaking on Sinai."
          },
          {
            value: 800,
            clue: "Because Moses said he was slow of speech, the Lord appointed this brother to speak to the people for him.",
            answer: "Who is Aaron?",
            reference: "Exodus 4:14",
            note: "Aaron the Levite could speak well, and the Lord said he would be Moses' mouth."
          },
          {
            value: 1000,
            clue: "The high priest wore this square breastpiece holding twelve stones, one for each tribe of Israel.",
            answer: "What is the breastpiece of judgment?",
            reference: "Exodus 28:15",
            note: "Each stone was engraved like a signet with the name of one of the twelve tribes."
          }
        ]
      },
      {
        name: "Judges and Kings",
        clues: [
          {
            value: 200,
            clue: "The Spirit of the Lord rushed upon this Nazirite, and he tore a young lion apart with his bare hands.",
            answer: "Who is Samson?",
            reference: "Judges 14:6",
            note: "Samson told neither his father nor his mother what he had done."
          },
          {
            value: 400,
            clue: "This left-handed judge of Israel hid a two-edged sword and delivered the people from Eglon king of Moab.",
            answer: "Who is Ehud?",
            reference: "Judges 3:15",
            note: "The Lord raised up Ehud the son of Gera as a deliverer for Israel."
          },
          {
            value: 600,
            clue: "The boy Samuel was lying down in the temple when the Lord called him, while he was serving under this priest.",
            answer: "Who is Eli?",
            reference: "1 Samuel 3:1",
            note: "Samuel ran to Eli, thinking Eli had called, until Eli realized the Lord was calling the boy."
          },
          {
            value: 800,
            clue: "David slung a stone that sank into the forehead of this Philistine champion, and the giant fell on his face.",
            answer: "Who is Goliath?",
            reference: "1 Samuel 17:49",
            note: "David prevailed over the Philistine with a sling and a stone and struck him down."
          },
          {
            value: 1000,
            clue: "When the Lord offered to give Solomon whatever he asked, the king requested this so he could govern God's people.",
            answer: "What is an understanding mind?",
            reference: "1 Kings 3:9",
            note: "It pleased the Lord that Solomon asked for wisdom to discern between good and evil."
          }
        ]
      },
      {
        name: "Life of Jesus",
        clues: [
          {
            value: 200,
            clue: "Joseph went from Nazareth to this city of David, where Mary gave birth to her firstborn son.",
            answer: "Where is Bethlehem?",
            reference: "Luke 2:4",
            note: "Jesus was laid in a manger because there was no place for them in the inn."
          },
          {
            value: 400,
            clue: "Jesus came from Galilee to the Jordan to be baptized by this prophet.",
            answer: "Who is John the Baptist?",
            reference: "Matthew 3:13",
            note: "John would have prevented Him, saying he needed to be baptized by Jesus."
          },
          {
            value: 600,
            clue: "At a wedding in Cana of Galilee, Jesus turned water into this, His first sign.",
            answer: "What is wine?",
            reference: "John 2:9",
            note: "The master of the feast tasted the water now become wine and did not know where it came from."
          },
          {
            value: 800,
            clue: "Jesus fed about five thousand men using five loaves and this many fish.",
            answer: "What is two?",
            reference: "Matthew 14:17",
            note: "The disciples said they had only five loaves and two fish, and all ate and were satisfied."
          },
          {
            value: 1000,
            clue: "Jesus called this brother of Mary and Martha out of the tomb after he had been dead four days.",
            answer: "Who is Lazarus?",
            reference: "John 11:43",
            note: "Jesus cried with a loud voice, \"Lazarus, come out,\" and the man who had died came out."
          }
        ]
      },
      {
        name: "Parables",
        clues: [
          {
            value: 200,
            clue: "In this parable, a traveler is beaten and left half dead, and a man from Samaria binds his wounds.",
            answer: "What is the parable of the Good Samaritan?",
            reference: "Luke 10:33",
            note: "A Samaritan had compassion, poured oil and wine on the wounds, and took the man to an inn."
          },
          {
            value: 400,
            clue: "In the parable of the sower, seed that fell on this kind of ground produced grain, some a hundredfold.",
            answer: "What is good soil?",
            reference: "Matthew 13:8",
            note: "Other seeds fell on the path, rocky ground, and among thorns, but this soil yielded a crop."
          },
          {
            value: 600,
            clue: "A father ran, embraced, and kissed this younger son who had wasted his inheritance in reckless living.",
            answer: "Who is the prodigal son?",
            reference: "Luke 15:20",
            note: "While the son was still a long way off, his father saw him and felt compassion."
          },
          {
            value: 800,
            clue: "Ten virgins took lamps to meet the bridegroom; this many were wise and took flasks of oil.",
            answer: "What is five?",
            reference: "Matthew 25:2",
            note: "Five were foolish and took no oil with them, while five wise virgins took flasks of oil."
          },
          {
            value: 1000,
            clue: "A merchant seeking fine pearls found one pearl of great value and sold all he had to buy it. Jesus said the kingdom of heaven is like this.",
            answer: "What is the parable of the pearl of great value?",
            reference: "Matthew 13:45",
            note: "The merchant sold everything he owned in order to buy that one pearl."
          }
        ]
      },
      {
        name: "The Early Church",
        clues: [
          {
            value: 200,
            clue: "When this feast day arrived, the disciples were together and were filled with the Holy Spirit.",
            answer: "What is Pentecost?",
            reference: "Acts 2:1",
            note: "A sound like a mighty rushing wind filled the house, and divided tongues as of fire appeared."
          },
          {
            value: 400,
            clue: "This disciple denied knowing Jesus three times, and immediately the rooster crowed.",
            answer: "Who is Peter?",
            reference: "Luke 22:61",
            note: "The Lord turned and looked at Peter, and Peter remembered the word the Lord had spoken."
          },
          {
            value: 600,
            clue: "Saul was approaching this city when a light from heaven flashed around him, and he heard the Lord speak.",
            answer: "Where is Damascus?",
            reference: "Acts 9:3",
            note: "Saul fell to the ground and heard a voice saying, \"Saul, Saul, why are you persecuting me?\""
          },
          {
            value: 800,
            clue: "This seller of purple goods from Thyatira was listening, and the Lord opened her heart to pay attention to Paul.",
            answer: "Who is Lydia?",
            reference: "Acts 16:14",
            note: "She was baptized, and her household, and she urged Paul and his companions to stay at her home."
          },
          {
            value: 1000,
            clue: "Paul and Silas were praying and singing hymns in prison in this city when an earthquake opened the doors.",
            answer: "Where is Philippi?",
            reference: "Acts 16:26",
            note: "The jailer was about to kill himself, but Paul cried out that all the prisoners were still there."
          }
        ]
      }
    ],
    round2: [
      {
        name: "Prophets",
        clues: [
          {
            value: 400,
            clue: "The Lord appointed a great fish to swallow this prophet, who was in its belly three days and three nights.",
            answer: "Who is Jonah?",
            reference: "Jonah 1:17",
            note: "Jonah had fled from the presence of the Lord instead of going to Nineveh."
          },
          {
            value: 800,
            clue: "This prophet gathered Israel and the prophets of Baal on Mount Carmel, and the fire of the Lord fell.",
            answer: "Who is Elijah?",
            reference: "1 Kings 18:38",
            note: "The fire consumed the burnt offering, the wood, the stones, the dust, and the water in the trench."
          },
          {
            value: 1200,
            clue: "The Lord told this prophet to take Gomer as a wife, as a living picture of Israel's unfaithfulness.",
            answer: "Who is Hosea?",
            reference: "Hosea 1:2",
            note: "The land was committing great whoredom by forsaking the Lord."
          },
          {
            value: 1600,
            clue: "The Lord set this prophet in a valley full of dry bones and told him to prophesy over them.",
            answer: "Who is Ezekiel?",
            reference: "Ezekiel 37:1",
            note: "Breath entered the bones, they lived, and they stood on their feet, an exceedingly great army."
          },
          {
            value: 2000,
            clue: "This prophet was lowered into a cistern with ropes, sank in the mud, and was later pulled out by Ebed-melech.",
            answer: "Who is Jeremiah?",
            reference: "Jeremiah 38:6",
            note: "Ebed-melech the Ethiopian took men and lifted Jeremiah out of the cistern with rags and ropes."
          }
        ]
      },
      {
        name: "Psalms and Wisdom",
        clues: [
          {
            value: 400,
            clue: "This psalm of David opens with the words, \"The Lord is my shepherd; I shall not want.\"",
            answer: "What is Psalm 23?",
            reference: "Psalm 23:1",
            note: "The psalm continues with green pastures, still waters, and the valley of the shadow of death."
          },
          {
            value: 800,
            clue: "Proverbs says the fear of the Lord is the beginning of this.",
            answer: "What is knowledge?",
            reference: "Proverbs 1:7",
            note: "The same verse says fools despise wisdom and instruction."
          },
          {
            value: 1200,
            clue: "The opening verse of Proverbs names this son of David, king of Israel, as the source of these sayings.",
            answer: "Who is Solomon?",
            reference: "Proverbs 1:1",
            note: "The proverbs were given to know wisdom and instruction and to understand words of insight."
          },
          {
            value: 1600,
            clue: "Job's three friends who came to show sympathy were Eliphaz the Temanite, Bildad the Shuhite, and this Naamathite.",
            answer: "Who is Zophar?",
            reference: "Job 2:11",
            note: "The three friends sat with Job on the ground seven days and seven nights without speaking."
          },
          {
            value: 2000,
            clue: "The Preacher writes that for everything there is a season, and a time for every matter under this.",
            answer: "What is heaven?",
            reference: "Ecclesiastes 3:1",
            note: "The chapter then lists times to be born and die, plant and pluck up, weep and laugh."
          }
        ]
      },
      {
        name: "Signs and Wonders",
        clues: [
          {
            value: 400,
            clue: "In the fourth watch of the night, Jesus came to the disciples, walking on this.",
            answer: "What is the sea?",
            reference: "Matthew 14:25",
            note: "The boat was a long distance from the land, beaten by the waves, for the wind was against them."
          },
          {
            value: 800,
            clue: "Jesus anointed a man born blind with mud and told him to wash in this pool, and he came back seeing.",
            answer: "What is Siloam?",
            reference: "John 9:7",
            note: "The name Siloam means Sent, and the man went, washed, and returned seeing."
          },
          {
            value: 1200,
            clue: "At the pool called Bethesda, Jesus healed a man who had been an invalid for this many years.",
            answer: "What is thirty-eight?",
            reference: "John 5:5",
            note: "Jesus said to him, \"Get up, take up your bed, and walk,\" and at once the man was healed."
          },
          {
            value: 1600,
            clue: "Jesus took a synagogue ruler's daughter by the hand and said, \"Talitha cumi,\" and she arose. This ruler had begged Jesus to come.",
            answer: "Who is Jairus?",
            reference: "Mark 5:22",
            note: "Jairus fell at Jesus' feet and implored Him to lay hands on his little daughter."
          },
          {
            value: 2000,
            clue: "When Jesus was arrested, Simon Peter cut off the right ear of this servant of the high priest.",
            answer: "Who is Malchus?",
            reference: "John 18:10",
            note: "Jesus told Peter to put the sword into its sheath, and Luke records that Jesus touched the ear and healed him."
          }
        ]
      },
      {
        name: "Letters of Paul",
        clues: [
          {
            value: 400,
            clue: "Paul wrote that faith, hope, and this abide, and the greatest of these is this.",
            answer: "What is love?",
            reference: "1 Corinthians 13:13",
            note: "Paul had just described love as patient and kind, not envious or boastful."
          },
          {
            value: 800,
            clue: "Paul lists love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control as this.",
            answer: "What is the fruit of the Spirit?",
            reference: "Galatians 5:22",
            note: "Against such things there is no law."
          },
          {
            value: 1200,
            clue: "Paul told the Philippians, \"I can do all things through him who strengthens me.\" The letter presents this One as the source of that strength.",
            answer: "Who is Christ?",
            reference: "Philippians 4:13",
            note: "Paul had learned to be content in plenty and in hunger, in abundance and in need."
          },
          {
            value: 1600,
            clue: "Paul wrote this short letter appealing for Onesimus, a slave who had become useful to him in prison.",
            answer: "What is Philemon?",
            reference: "Philemon 1:10",
            note: "Paul appealed to Philemon to receive Onesimus no longer as a slave but as a beloved brother."
          },
          {
            value: 2000,
            clue: "Paul writes that all have sinned and fall short of this of God.",
            answer: "What is the glory of God?",
            reference: "Romans 3:23",
            note: "The next verse says sinners are justified by His grace as a gift through the redemption in Christ Jesus."
          }
        ]
      },
      {
        name: "Women of Scripture",
        clues: [
          {
            value: 400,
            clue: "This wife of Abraham laughed to herself when she heard she would bear a son in her old age.",
            answer: "Who is Sarah?",
            reference: "Genesis 18:12",
            note: "The Lord asked why Sarah laughed, and later she bore Isaac at the appointed time."
          },
          {
            value: 800,
            clue: "This Moabite woman told Naomi, \"Where you go I will go, and where you lodge I will lodge.\"",
            answer: "Who is Ruth?",
            reference: "Ruth 1:16",
            note: "Ruth also said, \"Your people shall be my people, and your God my God.\""
          },
          {
            value: 1200,
            clue: "This prophetess judged Israel and used to sit under a palm between Ramah and Bethel.",
            answer: "Who is Deborah?",
            reference: "Judges 4:5",
            note: "The people of Israel came up to her for judgment, and she summoned Barak to fight Sisera."
          },
          {
            value: 1600,
            clue: "This queen told Mordecai she would go to the king uninvited, saying, \"If I perish, I perish.\"",
            answer: "Who is Esther?",
            reference: "Esther 4:16",
            note: "She asked the Jews in Susa to fast for her for three days, night and day."
          },
          {
            value: 2000,
            clue: "This prophetess, the daughter of Phanuel of the tribe of Asher, spoke of the child Jesus to all who were waiting for redemption.",
            answer: "Who is Anna?",
            reference: "Luke 2:36",
            note: "She was advanced in years and did not depart from the temple, worshiping with fasting and prayer."
          }
        ]
      },
      {
        name: "Revelation",
        clues: [
          {
            value: 400,
            clue: "John was on this island on account of the word of God and the testimony of Jesus when he received the Revelation.",
            answer: "Where is Patmos?",
            reference: "Revelation 1:9",
            note: "John was in the Spirit on the Lord's day and heard a loud voice like a trumpet."
          },
          {
            value: 800,
            clue: "The risen Christ told the church in this city to be faithful unto death and He would give the crown of life.",
            answer: "Where is Smyrna?",
            reference: "Revelation 2:10",
            note: "The letter also says not to fear what they were about to suffer."
          },
          {
            value: 1200,
            clue: "In the new heaven and new earth, God will wipe away every tear, and this will be no more.",
            answer: "What is death?",
            reference: "Revelation 21:4",
            note: "Neither shall there be mourning, nor crying, nor pain anymore, for the former things have passed away."
          },
          {
            value: 1600,
            clue: "The Lamb who was slain is worthy to take this sealed document and to open its seals.",
            answer: "What is the scroll?",
            reference: "Revelation 5:9",
            note: "The living creatures and elders sang a new song because the Lamb was slain and ransomed people for God."
          },
          {
            value: 2000,
            clue: "The wall of the new Jerusalem had twelve foundations, and on them were the twelve names of the twelve apostles of this One.",
            answer: "Who is the Lamb?",
            reference: "Revelation 21:14",
            note: "The city also had twelve gates, and at the gates twelve angels, with names of the twelve tribes of Israel."
          }
        ]
      }
    ],
    final: {
      category: "Resurrection Appearances",
      clue: "That same day, two disciples were walking to this village about seven miles from Jerusalem when the risen Jesus drew near and went with them.",
      answer: "Where is Emmaus?",
      reference: "Luke 24:13",
      note: "Their eyes were kept from recognizing Him until He took bread, blessed it, broke it, and gave it to them."
    }
  };

  root.BIBLE_JEOPARDY_QUESTIONS = QUESTIONS;
})(typeof window !== "undefined" ? window : globalThis);
