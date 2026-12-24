/* Bible Jeopardy v2 clue bank. 61 clues: 30 Round 1, 30 Round 2, 1 Final. */
(function (root) {
  "use strict";

  var QUESTIONS = {
    round1: [
      {
        name: "Minor Prophets",
        clues: [
          {
            value: 200,
            clue: "This prophet told Amaziah that he was no prophet, and he said he was a herdsman and a gatherer of sycamore fruit.",
            answer: "Who is Amos?",
            reference: "Amos 7:14",
            note: "Amos 1:1 says he was among the herdsmen of Tekoa, and he spoke concerning Israel in the days of Uzziah."
          },
          {
            value: 400,
            clue: "This prophet said that out of Bethlehem Ephrathah would come one who is to be ruler in Israel, whose goings forth are from of old.",
            answer: "Who is Micah?",
            reference: "Micah 5:2",
            note: "The verse looks to a ruler from Bethlehem whose origin is from everlasting."
          },
          {
            value: 600,
            clue: "This prophet wrote that the just shall live by his faith, while the soul of the proud is not upright.",
            answer: "Who is Habakkuk?",
            reference: "Habakkuk 2:4",
            note: "The verse contrasts a lifted-up soul with the life of the just."
          },
          {
            value: 800,
            clue: "In the second year of Darius, this prophet told the people to go up to the mountain, bring wood, and build the house.",
            answer: "Who is Haggai?",
            reference: "Haggai 1:8",
            note: "Haggai 1:1 names the prophet in the second year of Darius the king."
          },
          {
            value: 1000,
            clue: "This prophet recorded the Lord's command to bring all the tithes into the storehouse, so that there may be food in His house.",
            answer: "Who is Malachi?",
            reference: "Malachi 3:10",
            note: "The Lord said to prove Him and see whether He would open the windows of heaven."
          }
        ]
      },
      {
        name: "The Judges",
        clues: [
          {
            value: 200,
            clue: "The angel of the Lord sat under an oak in Ophrah, and this son of Joash was threshing wheat by the winepress to hide it from the Midianites.",
            answer: "Who is Gideon?",
            reference: "Judges 6:11",
            note: "The oak belonged to Joash the Abiezrite, and Gideon was hiding the wheat from Midian."
          },
          {
            value: 400,
            clue: "Deborah called this son of Abinoam out of Kedesh-naphtali, and she told him to take ten thousand men toward Mount Tabor.",
            answer: "Who is Barak?",
            reference: "Judges 4:6",
            note: "The men were to come from Naphtali and Zebulun, and the Lord would draw Sisera to the river Kishon."
          },
          {
            value: 600,
            clue: "This Gileadite vowed a vow to the Lord before fighting the Ammonites, and he promised that whatever came out of his house to meet him would be offered up.",
            answer: "Who is Jephthah?",
            reference: "Judges 11:30",
            note: "Judges 11:31 records the vow that whatever came out to meet him would be the Lord's."
          },
          {
            value: 800,
            clue: "When Israel cried to the Lord, He raised up this first deliverer, the son of Kenaz and Caleb's younger brother.",
            answer: "Who is Othniel?",
            reference: "Judges 3:9",
            note: "The Lord raised him up after Israel cried out, and he delivered them."
          },
          {
            value: 1000,
            clue: "After Ehud, this son of Anath struck down six hundred Philistines with an oxgoad, and he also delivered Israel.",
            answer: "Who is Shamgar?",
            reference: "Judges 3:31",
            note: "The text places him after Ehud and says that he also delivered Israel."
          }
        ]
      },
      {
        name: "Judah's Kings",
        clues: [
          {
            value: 200,
            clue: "This son of Solomon went to Shechem to be made king, and he forsook the counsel of the old men.",
            answer: "Who is Rehoboam?",
            reference: "1 Kings 12:8",
            note: "1 Kings 12:1 names Rehoboam at Shechem, and 1 Kings 12:8 says he consulted the young men instead."
          },
          {
            value: 400,
            clue: "This king of Judah was sick unto death, and the Lord said He would add fifteen years to his life.",
            answer: "Who is Hezekiah?",
            reference: "2 Kings 20:6",
            note: "2 Kings 20:11 adds that the shadow went ten degrees backward on the dial of Ahaz."
          },
          {
            value: 600,
            clue: "Hilkiah the high priest found the Book of the Law in the house of the Lord during the reign of this king, who began to reign at eight years old.",
            answer: "Who is Josiah?",
            reference: "2 Kings 22:8",
            note: "2 Kings 22:1 says Josiah was eight years old when he began to reign."
          },
          {
            value: 800,
            clue: "When Moab and Ammon came against this king of Judah, he appointed singers to go out before the army and praise the Lord.",
            answer: "Who is Jehoshaphat?",
            reference: "2 Chronicles 20:21",
            note: "2 Chronicles 20:1 names the king whom Moab and Ammon came against."
          },
          {
            value: 1000,
            clue: "This king became angry while holding a censer, and leprosy broke out on his forehead in the house of the Lord.",
            answer: "Who is Uzziah?",
            reference: "2 Chronicles 26:19",
            note: "2 Chronicles 26:16 says his heart was lifted up, and he went into the temple to burn incense."
          }
        ]
      },
      {
        name: "Ezra and Nehemiah",
        clues: [
          {
            value: 200,
            clue: "This ready scribe prepared his heart to seek the Law of the Lord, and to do it, and to teach statutes and judgments in Israel.",
            answer: "Who is Ezra?",
            reference: "Ezra 7:10",
            note: "Ezra 7:6 calls him a ready scribe in the Law of Moses."
          },
          {
            value: 400,
            clue: "This cupbearer asked the king to send him to Judah, to the city of his fathers' graves, so that he might rebuild it.",
            answer: "Who is Nehemiah?",
            reference: "Nehemiah 2:5",
            note: "Nehemiah 1:11 says, \"For I was the king's cupbearer.\""
          },
          {
            value: 600,
            clue: "Nehemiah was in the palace of this city when Hanani reported that Jerusalem's wall was broken down.",
            answer: "Where is Shushan?",
            reference: "Nehemiah 1:1",
            note: "Nehemiah 1:2 names Hanani, and Nehemiah 1:3 records the report about the wall. Some translations call the city Susa."
          },
          {
            value: 800,
            clue: "When this Horonite heard that a man had come to seek the welfare of Israel, it grieved him exceedingly, and later he mocked the Jews who were building the wall.",
            answer: "Who is Sanballat?",
            reference: "Nehemiah 2:10",
            note: "Nehemiah 4:1 says Sanballat was angry and mocked the Jews when they built the wall."
          },
          {
            value: 1000,
            clue: "In the month of Nisan, in the twentieth year of this king, Nehemiah took up the wine and gave it to the king.",
            answer: "Who is Artaxerxes?",
            reference: "Nehemiah 2:1",
            note: "Nehemiah had not been sad in the king's presence before that day."
          }
        ]
      },
      {
        name: "Covenant Signs",
        clues: [
          {
            value: 200,
            clue: "God told Abraham that every male among them should be circumcised, and this would be a token of the covenant between them.",
            answer: "What is circumcision?",
            reference: "Genesis 17:11",
            note: "Genesis 17:10 says every man child among them shall be circumcised."
          },
          {
            value: 400,
            clue: "The Lord told Moses that Israel must keep His Sabbaths, for this is a sign between Him and them throughout their generations.",
            answer: "What is the Sabbath?",
            reference: "Exodus 31:13",
            note: "Exodus 31:16 calls the Sabbath a perpetual covenant."
          },
          {
            value: 600,
            clue: "Moses sprinkled blood on the people and said, \"Behold the blood of\" this, which the Lord had made with them concerning all these words.",
            answer: "What is the covenant?",
            reference: "Exodus 24:8",
            note: "Moses had already read the book of the covenant in the hearing of the people."
          },
          {
            value: 800,
            clue: "The Lord declared that the days were coming when He would make this with the house of Israel and with the house of Judah, not like the covenant made when He brought them out of Egypt.",
            answer: "What is a new covenant?",
            reference: "Jeremiah 31:31",
            note: "Jeremiah 31:33 says the Lord would put His law in their inward parts and write it on their hearts."
          },
          {
            value: 1000,
            clue: "This king of Salem brought forth bread and wine, and he was the priest of the most high God.",
            answer: "Who is Melchizedek?",
            reference: "Genesis 14:18",
            note: "Genesis 14:19 says he blessed Abram of the most high God, possessor of heaven and earth."
          }
        ]
      },
      {
        name: "Kingdom Parables",
        clues: [
          {
            value: 200,
            clue: "Jesus asked what man, having a hundred sheep, would not leave the ninety-nine and go after the lost one until he finds it.",
            answer: "What is the parable of the lost sheep?",
            reference: "Luke 15:4",
            note: "Luke 15:5 says that when he finds it, he lays it on his shoulders, rejoicing."
          },
          {
            value: 400,
            clue: "A man going on a journey entrusted five talents, two talents, and one talent to his servants, each according to his ability.",
            answer: "What is the parable of the talents?",
            reference: "Matthew 25:15",
            note: "Matthew 25:14 says the man called his own servants and delivered unto them his goods."
          },
          {
            value: 600,
            clue: "A king forgave a servant a huge debt, but that servant seized a fellow servant who owed him a small sum.",
            answer: "What is the parable of the unforgiving servant?",
            reference: "Matthew 18:23",
            note: "Matthew 18:24 names the first debt as ten thousand talents, and Matthew 18:28 names the second as a hundred pence."
          },
          {
            value: 800,
            clue: "A householder hired laborers at different hours, and those hired about the eleventh hour each received a denarius.",
            answer: "What is the parable of the laborers in the vineyard?",
            reference: "Matthew 20:1",
            note: "Matthew 20:9 says that when they came that were hired about the eleventh hour, they received every man a penny."
          },
          {
            value: 1000,
            clue: "Two men went up into the temple to pray, one a Pharisee and the other a tax collector, and the tax collector would not even lift up his eyes.",
            answer: "What is the parable of the Pharisee and the tax collector?",
            reference: "Luke 18:10",
            note: "Luke 18:13 says the tax collector stood afar off and said, \"God be merciful to me a sinner.\""
          }
        ]
      }
    ],
    round2: [
      {
        name: "Missionary Journeys",
        clues: [
          {
            value: 400,
            clue: "Barnabas found Saul and brought him to this city, and there the disciples were first called Christians.",
            answer: "Where is Antioch?",
            reference: "Acts 11:26",
            note: "Acts 11:25 says Barnabas departed to Tarsus to seek Saul."
          },
          {
            value: 800,
            clue: "Paul stood in the midst of Mars Hill, also called the Areopagus, in this city, and he spoke to its men.",
            answer: "Where is Athens?",
            reference: "Acts 17:22",
            note: "Acts 17:19 says they brought him to the Areopagus and asked about his new doctrine."
          },
          {
            value: 1200,
            clue: "Demetrius, a silversmith, made silver shrines for Diana, and he stirred up no small stir among the craftsmen of this city.",
            answer: "Where is Ephesus?",
            reference: "Acts 19:24",
            note: "Acts 19:28 records the cry, \"Great is Diana of the Ephesians.\""
          },
          {
            value: 1600,
            clue: "After they escaped the shipwreck, they learned the name of this island, and the people there showed unusual kindness.",
            answer: "Where is Malta?",
            reference: "Acts 28:1",
            note: "The KJV calls the island Melita. Acts 28:2 says the people showed no little kindness and received them all."
          },
          {
            value: 2000,
            clue: "In Troas, this young man sat in a window, sank into a deep sleep as Paul preached until midnight, and fell from the third loft.",
            answer: "Who is Eutychus?",
            reference: "Acts 20:9",
            note: "Acts 20:7 says Paul continued his speech until midnight, ready to depart on the morrow."
          }
        ]
      },
      {
        name: "Pauline Teaching",
        clues: [
          {
            value: 400,
            clue: "Paul wrote to this dearly beloved son, wishing him grace, mercy, and peace from God the Father and Christ Jesus.",
            answer: "Who is Timothy?",
            reference: "2 Timothy 1:2",
            note: "The greeting names Timothy as Paul's dearly beloved son."
          },
          {
            value: 800,
            clue: "Paul told believers to take this, and the sword of the Spirit, which is the word of God.",
            answer: "What is the helmet of salvation?",
            reference: "Ephesians 6:17",
            note: "The verse pairs the helmet with the sword of the Spirit."
          },
          {
            value: 1200,
            clue: "Paul called this brother, companion in labor, and fellow soldier the Philippians' messenger, and he sent him back to them.",
            answer: "Who is Epaphroditus?",
            reference: "Philippians 2:25",
            note: "Philippians 4:18 says Paul had received from Epaphroditus the things the church sent."
          },
          {
            value: 1600,
            clue: "Paul wrote to Philemon on behalf of this son, whom he had begotten in his bonds.",
            answer: "Who is Onesimus?",
            reference: "Philemon 1:10",
            note: "Paul appealed for Onesimus, who had become useful to him in prison."
          },
          {
            value: 2000,
            clue: "Paul told the Ephesians that this beloved brother and faithful minister in the Lord would make known all his affairs.",
            answer: "Who is Tychicus?",
            reference: "Ephesians 6:21",
            note: "Colossians 4:7 also calls Tychicus a beloved brother and a faithful minister."
          }
        ]
      },
      {
        name: "General Epistles",
        clues: [
          {
            value: 400,
            clue: "This letter tells scattered believers to be doers of the word, and not hearers only.",
            answer: "What is James?",
            reference: "James 1:22",
            note: "James 1:1 addresses the twelve tribes which are scattered abroad."
          },
          {
            value: 800,
            clue: "Peter blessed God, who caused believers to be born again to this through the resurrection of Jesus Christ from the dead.",
            answer: "What is a living hope?",
            reference: "1 Peter 1:3",
            note: "The KJV reads lively hope. The WEB reads living hope."
          },
          {
            value: 1200,
            clue: "This servant of Jesus Christ, and brother of James, exhorted readers to contend earnestly for the faith once delivered to the saints.",
            answer: "Who is Jude?",
            reference: "Jude 1:3",
            note: "Jude 1:1 identifies the writer as Jude, the servant of Jesus Christ and brother of James."
          },
          {
            value: 1600,
            clue: "This letter declares that God is light, and in Him is no darkness at all.",
            answer: "What is 1 John?",
            reference: "1 John 1:5",
            note: "The writer says this is the message heard from Him and declared to the readers."
          },
          {
            value: 2000,
            clue: "This man loved to have the preeminence among the church, and he did not receive the elder.",
            answer: "Who is Diotrephes?",
            reference: "3 John 1:9",
            note: "The elder wrote that Diotrephes would not receive them."
          }
        ]
      },
      {
        name: "Wisdom Literature",
        clues: [
          {
            value: 400,
            clue: "The Preacher says, \"Vanity of vanities,\" and he adds that all is this.",
            answer: "What is vanity?",
            reference: "Ecclesiastes 1:2",
            note: "Ecclesiastes 1:1 identifies the Preacher as the son of David, king in Jerusalem."
          },
          {
            value: 800,
            clue: "There was a man in the land of Uz, and this man was perfect and upright, one who feared God and turned away from evil.",
            answer: "Who is Job?",
            reference: "Job 1:1",
            note: "The opening verse names the land of Uz and describes the man as perfect and upright."
          },
          {
            value: 1200,
            clue: "The fear of the Lord is the beginning of this, and the knowledge of the Holy One is understanding.",
            answer: "What is wisdom?",
            reference: "Proverbs 9:10",
            note: "The verse joins the fear of the Lord with knowledge of the Holy One."
          },
          {
            value: 1600,
            clue: "This chapter opens with the words of this son of Jakeh, who spoke to Ithiel and Ucal.",
            answer: "Who is Agur?",
            reference: "Proverbs 30:1",
            note: "The verse says the man spoke to Ithiel, even to Ithiel and Ucal."
          },
          {
            value: 2000,
            clue: "The wrath of this son of Barachel the Buzite was kindled against Job, because Job justified himself rather than God.",
            answer: "Who is Elihu?",
            reference: "Job 32:2",
            note: "Elihu was of the kindred of Ram, and his anger burned because Job justified himself rather than God."
          }
        ]
      },
      {
        name: "Gospel Encounters",
        clues: [
          {
            value: 400,
            clue: "Jesus, being wearied with His journey, sat on this well, and a woman of Samaria came to draw water.",
            answer: "What is Jacob's well?",
            reference: "John 4:6",
            note: "John 4:5 places the well near Sychar, by the ground Jacob gave to Joseph."
          },
          {
            value: 800,
            clue: "This chief tax collector was rich, and he climbed a sycamore tree to see Jesus, for he was little of stature.",
            answer: "Who is Zacchaeus?",
            reference: "Luke 19:2-4",
            note: "Luke 19:3 says he could not see Jesus for the crowd, because he was little of stature. Luke 19:4 says he climbed a sycamore tree."
          },
          {
            value: 1200,
            clue: "This Pharisee, a ruler of the Jews, came to Jesus by night.",
            answer: "Who is Nicodemus?",
            reference: "John 3:1",
            note: "John 3:2 says he came by night and called Jesus a teacher come from God."
          },
          {
            value: 1600,
            clue: "As Jesus went out of Jericho, this blind beggar, the son of Timaeus, sat by the highway begging.",
            answer: "Who is Bartimaeus?",
            reference: "Mark 10:46",
            note: "Mark 10:47 says he began to cry out, \"Jesus, thou Son of David, have mercy on me.\""
          },
          {
            value: 2000,
            clue: "Certain women who had been healed traveled with Jesus, including this woman called Magdalene, out of whom went seven demons.",
            answer: "Who is Mary Magdalene?",
            reference: "Luke 8:2",
            note: "Luke 8:3 also names Joanna the wife of Chuza, and Susanna, among those who ministered to Him."
          }
        ]
      },
      {
        name: "Sacred Places",
        clues: [
          {
            value: 400,
            clue: "Elkanah went up yearly from his city to worship and sacrifice to the Lord of hosts in this place, where Hophni and Phinehas were priests.",
            answer: "Where is Shiloh?",
            reference: "1 Samuel 1:3",
            note: "The two sons of Eli, Hophni and Phinehas, were priests of the Lord there."
          },
          {
            value: 800,
            clue: "The Lord told Joshua that He had given this city, its king, and its mighty men of valor into Joshua's hand.",
            answer: "Where is Jericho?",
            reference: "Joshua 6:2",
            note: "Joshua 6:1 says Jericho was shut up because of the children of Israel."
          },
          {
            value: 1200,
            clue: "David took this stronghold, and it is the city of David.",
            answer: "Where is Zion?",
            reference: "2 Samuel 5:7",
            note: "The verse says David took the stronghold of Zion, the same is the city of David."
          },
          {
            value: 1600,
            clue: "After his dream of a ladder, Jacob called the name of this place, but the name of the city was Luz at the first.",
            answer: "Where is Bethel?",
            reference: "Genesis 28:19",
            note: "Genesis 28:16 says Jacob awoke and said, \"Surely the Lord is in this place, and I knew it not.\""
          },
          {
            value: 2000,
            clue: "Jeroboam set one golden calf in Bethel, and he put the other in this northern city.",
            answer: "Where is Dan?",
            reference: "1 Kings 12:29",
            note: "1 Kings 12:28 says the king made two calves of gold after taking counsel."
          }
        ]
      }
    ],
    final: {
      category: "A Desert Road",
      clue: "An angel told Philip to go toward the south, to the road that goes down from Jerusalem to Gaza. Philip met this Ethiopian court official, who was reading Isaiah in his chariot.",
      answer: "Who is the Ethiopian eunuch?",
      reference: "Acts 8:27",
      note: "Acts 8:26 names the Gaza road, and Acts 8:28 says the official was returning and reading Isaiah the prophet."
    }
  };

  root.BIBLE_JEOPARDY_QUESTIONS = QUESTIONS;
})(typeof window !== "undefined" ? window : globalThis);
