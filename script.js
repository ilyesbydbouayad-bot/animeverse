
/* =========================================
   ANIMEVERSE
   100 ANIMES - AFFICHES ANILIST
   NOTES - FAVORIS - RECHERCHE - TOP 10
   PLATEFORMES OFFICIELLES
========================================= */

// ======================================
// 1. CATALOGUE DES 100 ANIMES
// Format : titre, note, genres, statut, épisodes, description
// ======================================

const animeList = [
["One Piece",9.8,["Action","Aventure"],"En cours",1000,"Monkey D. Luffy rêve de devenir le Roi des Pirates. Après avoir mangé un fruit du démon, son corps devient élastique. Il rassemble un équipage et part explorer les océans à la recherche du légendaire trésor One Piece."],
["Naruto",10,["Action","Aventure"],"Terminé",220,"Naruto Uzumaki est un jeune ninja rejeté par son village à cause du démon renard enfermé en lui. Il rêve de devenir Hokage et apprend avec Sasuke, Sakura et Kakashi la valeur de l'amitié, du courage et de la persévérance."],
["Attack on Titan",9.7,["Action","Drame"],"Terminé",87,"L'humanité vit enfermée derrière d'immenses murailles pour échapper aux Titans. Après une attaque dévastatrice, Eren, Mikasa et Armin rejoignent l'armée. Leur combat révèle progressivement les secrets de leur monde."],
["Demon Slayer",9.4,["Action","Fantastique"],"En cours",60,"Tanjiro Kamado mène une vie paisible jusqu'au jour où un démon attaque sa famille. Sa sœur Nezuko survit mais devient un démon. Tanjiro rejoint les pourfendeurs pour tenter de lui rendre son humanité."],
["Jujutsu Kaisen",9.2,["Action","Fantastique"],"En cours",47,"Yuji Itadori est un lycéen doté de capacités physiques exceptionnelles. En avalant un objet maudit, il devient l'hôte de Sukuna. Il rejoint une école spécialisée dans l'exorcisme pour combattre les fléaux."],
["Death Note",9.3,["Drame","Fantastique"],"Terminé",37,"Light Yagami découvre un carnet appelé Death Note. Toute personne dont le nom y est écrit meurt. Il décide de créer un monde sans criminels, mais attire l'attention du détective L."],
["Hunter x Hunter",9.6,["Action","Aventure"],"En pause",148,"Gon Freecss découvre que son père est un Hunter célèbre. Pour le retrouver, il passe l'examen des Hunters et rencontre Killua, Kurapika et Leorio. Ensemble, ils explorent un monde rempli de dangers et de mystères."],
["Spy x Family",8.9,["Action","Comédie"],"En cours",37,"Un espion doit créer une famille pour accomplir une mission secrète. Il adopte Anya, qui peut lire les pensées, et épouse Yor, qui cache elle aussi une identité secrète. Aucun ne connaît tous les secrets des autres."],
["Haikyuu!!",9.1,["Sport","Comédie"],"Terminé",85,"Shoyo Hinata est passionné de volleyball malgré sa petite taille. Au lycée Karasuno, il retrouve Kageyama. Les deux joueurs doivent apprendre à coopérer pour faire progresser leur équipe."],
["Solo Leveling",9.4,["Action","Fantastique"],"En cours",25,"Dans un monde rempli de portails et de donjons, Sung Jinwoo est considéré comme le chasseur le plus faible. Après une mission dangereuse, il obtient un système mystérieux qui lui permet de devenir plus puissant."],
["Dragon Ball Z",9.4,["Action","Aventure"],"Terminé",291,"Goku découvre ses véritables origines et apprend qu'il appartient au peuple des Saiyans. Avec ses amis, il protège la Terre contre Freezer, Cell et Majin Buu."],
["Dragon Ball Super",8.8,["Action","Aventure"],"Terminé",131,"Après Dragon Ball Z, Goku découvre que son univers n'est qu'un parmi de nombreux autres. Il rencontre Beerus et affronte des combattants venus d'autres univers."],
["Bleach",9.0,["Action","Fantastique"],"Terminé",366,"Ichigo Kurosaki est un adolescent capable de voir les esprits. Sa rencontre avec Rukia, une Shinigami, lui donne des pouvoirs et l'entraîne dans le combat contre les Hollows."],
["Tokyo Revengers",8.5,["Action","Drame"],"Terminé",50,"Takemichi Hanagaki découvre qu'il peut retourner plusieurs années dans le passé. Il décide de changer le destin de ses proches et se retrouve impliqué dans des conflits entre gangs."],
["Chainsaw Man",9.0,["Action","Fantastique"],"En cours",12,"Denji vit dans la pauvreté et travaille comme chasseur de démons avec Pochita. Après un événement bouleversant, il devient Chainsaw Man et rejoint une organisation spécialisée dans la lutte contre les démons."],
["Blue Lock",8.9,["Sport","Drame"],"En cours",38,"Yoichi Isagi rejoint Blue Lock, un projet destiné à former le meilleur attaquant du monde. Les jeunes footballeurs doivent s'affronter et développer leur talent pour conserver leur place."],
["Frieren",9.7,["Aventure","Fantastique"],"En cours",28,"Après avoir vaincu le Roi Démon, Frieren reprend son voyage. Des années plus tard, elle réalise qu'elle n'a pas vraiment compris les émotions et les souvenirs de ses anciens compagnons."],
["Mob Psycho 100",9.2,["Action","Comédie"],"Terminé",37,"Mob est un collégien qui possède des pouvoirs psychiques extraordinaires. Il souhaite pourtant mener une vie normale et apprendre à communiquer avec les autres."],
["Vinland Saga",9.3,["Action","Drame"],"En cours",48,"Thorfinn grandit dans un monde dominé par les Vikings. Son parcours lui fait découvrir les conséquences de la vengeance, la valeur de la liberté et la difficulté de trouver un sens à sa vie."],
["One Punch Man",9.1,["Action","Comédie"],"En cours",24,"Saitama est un héros capable de vaincre presque tous ses adversaires en un seul coup. Malgré sa puissance, il s'ennuie et cherche un véritable défi."],
["The Promised Neverland",8.8,["Drame","Fantastique"],"Terminé",23,"Emma, Norman et Ray vivent dans un orphelinat qui semble parfait. Une découverte inattendue révèle une vérité inquiétante. Les trois amis élaborent un plan pour s'échapper."],
["Black Clover",8.7,["Action","Fantastique"],"Terminé",170,"Dans un monde où la magie détermine la place de chacun, Asta est né sans pouvoir magique. Il rêve pourtant de devenir Empereur-Mage et rejoint les chevaliers-mages."],
["Fire Force",8.6,["Action","Fantastique"],"Terminé",48,"Dans un monde où certains humains se transforment en créatures de feu, Shinra rejoint une brigade spécialisée. Il cherche à comprendre un événement mystérieux de son enfance."],
["Dr. Stone",8.8,["Aventure","Fantastique"],"Terminé",57,"Un mystérieux phénomène transforme presque toute l'humanité en pierre. Des milliers d'années plus tard, Senku se réveille et décide de reconstruire la civilisation grâce aux sciences."],
["My Hero Academia",9.0,["Action","Aventure"],"Terminé",159,"Dans un monde où la majorité possède des pouvoirs appelés Alters, Izuku Midoriya est né sans capacité. Il rêve pourtant de devenir un héros et intègre le lycée Yuei."],
["Sword Art Online",8.2,["Action","Fantastique"],"En cours",96,"Kirito participe à un jeu vidéo en réalité virtuelle appelé Sword Art Online. Les joueurs découvrent qu'ils ne peuvent plus se déconnecter et doivent terminer le jeu."],
["Re:Zero",8.9,["Drame","Fantastique"],"En cours",50,"Subaru Natsuki est transporté dans un monde fantastique. Il découvre une capacité mystérieuse lui permettant de revenir à un moment antérieur après certains événements."],
["Overlord",8.5,["Action","Fantastique"],"En cours",52,"Momonga reste connecté à son jeu en ligne préféré jusqu'à sa fermeture. Il se retrouve pourtant dans le monde du jeu, dans le corps de son personnage surpuissant."],
["The Rising of the Shield Hero",8.4,["Action","Aventure"],"En cours",50,"Naofumi est transporté dans un monde fantastique avec trois autres héros. Il reçoit un bouclier comme arme légendaire et doit apprendre à survivre après une accusation injuste."],
["Mashle",8.4,["Action","Comédie"],"Terminé",24,"Dans un monde où la magie est indispensable, Mash Burnedead est incapable de lancer le moindre sort. Il possède cependant une force physique exceptionnelle et rejoint une école de magie."],
["Classroom of the Elite",8.7,["Drame"],"En cours",38,"Kiyotaka Ayanokoji intègre un lycée prestigieux où les élèves sont organisés autour d'un système de compétition exigeant. Derrière son attitude discrète, il cache des capacités remarquables."],
["Kaguya-sama: Love Is War",9.0,["Comédie"],"Terminé",37,"Kaguya Shinomiya et Miyuki Shirogane éprouvent des sentiments l'un pour l'autre. Aucun ne veut avouer son amour en premier. Leur relation devient une succession de stratégies amusantes."],
["Your Lie in April",9.1,["Drame"],"Terminé",22,"Kosei Arima était un jeune pianiste talentueux, mais un événement personnel l'a éloigné de la musique. Sa rencontre avec Kaori, une violoniste pleine d'énergie, bouleverse son quotidien."],
["Violet Evergarden",9.3,["Drame"],"Terminé",13,"Après une guerre qui a marqué son existence, Violet devient écrivaine de lettres. Elle aide les autres à exprimer leurs sentiments et apprend progressivement à comprendre les émotions humaines."],
["Erased",8.9,["Drame","Fantastique"],"Terminé",12,"Satoru Fujinuma possède une capacité mystérieuse qui le ramène dans le passé. Il est transporté plusieurs années en arrière et tente de changer le cours de son histoire."],
["Steins;Gate",9.4,["Drame","Fantastique"],"Terminé",24,"Rintaro Okabe est un jeune scientifique amateur. Avec ses amis, il découvre une invention qui semble permettre d'envoyer des messages vers le passé."],
["Code Geass",9.3,["Action","Drame"],"Terminé",50,"Dans un monde dominé par l'Empire de Britannia, Lelouch obtient le Geass, un pouvoir lui permettant de donner un ordre absolu. Il décide de combattre l'empire."],
["Parasyte",8.9,["Action","Fantastique"],"Terminé",24,"Des organismes extraterrestres arrivent sur Terre et prennent le contrôle de corps humains. Shinichi est attaqué, mais le parasite ne parvient à contrôler que sa main droite."],
["Berserk",9.2,["Action","Drame"],"Terminé",25,"Dans un univers médiéval sombre, Guts est un mercenaire solitaire. Son destin change lorsqu'il rencontre Griffith et rejoint la troupe du Faucon."],
["Hellsing Ultimate",9.0,["Action","Fantastique"],"Terminé",10,"L'organisation Hellsing protège l'Angleterre contre les créatures surnaturelles. Son arme la plus redoutable est Alucard, un vampire extrêmement puissant."],
["Fairy Tail",8.6,["Action","Aventure"],"Terminé",328,"Lucy Heartfilia rêve de rejoindre la guilde Fairy Tail. Elle rencontre Natsu et Happy et découvre un groupe de mages puissants et excentriques."],
["Magi",8.5,["Action","Aventure"],"Terminé",50,"Aladdin voyage avec sa flûte magique et son compagnon Ugo. Il rencontre Alibaba, qui rêve d'explorer les donjons remplis de trésors."],
["The Seven Deadly Sins",8.4,["Action","Fantastique"],"Terminé",100,"Les Seven Deadly Sins sont des chevaliers légendaires accusés d'avoir trahi leur royaume. La princesse Elizabeth part à leur recherche pour sauver son pays."],
["Assassination Classroom",8.9,["Action","Comédie"],"Terminé",47,"Une créature mystérieuse devient le professeur d'une classe particulière. Les élèves doivent apprendre auprès de leur enseignant tout en accomplissant une mission difficile."],
["Kuroko's Basketball",8.7,["Sport"],"Terminé",75,"Tetsuya Kuroko est un joueur de basketball discret. Il rejoint le lycée Seirin et fait équipe avec Taiga Kagami pour battre les anciens membres de la Génération des Miracles."],
["Slam Dunk",9.1,["Sport","Comédie"],"Terminé",101,"Hanamichi Sakuragi décide de rejoindre l'équipe de basketball de son lycée. Il découvre une véritable passion pour ce sport et commence à progresser avec ses coéquipiers."],
["Food Wars!",8.3,["Comédie"],"Terminé",86,"Soma Yukihira rêve de devenir un grand chef. Il intègre une prestigieuse école de cuisine où les élèves doivent constamment prouver leur talent."],
["The Apothecary Diaries",9.2,["Drame"],"En cours",48,"Maomao est passionnée par les plantes médicinales, les poisons et les remèdes. Au palais impérial, elle résout des mystères médicaux et des intrigues."],
["Delicious in Dungeon",8.8,["Aventure","Comédie"],"Terminé",24,"Laios et ses compagnons retournent dans un donjon pour sauver une amie. Manquant de provisions, ils décident de cuisiner les monstres rencontrés pendant leur exploration."],

// ======================================
// 51 NOUVEAUX ANIMES
// ======================================

["Naruto Shippuden",10,["Action","Aventure"],"Terminé",500,"Après plusieurs années d'entraînement, Naruto revient au village de Konoha. Il retrouve ses amis et poursuit son objectif de devenir Hokage, tout en affrontant l'organisation Akatsuki et en cherchant à ramener Sasuke."],
["Tokyo Ghoul",8.6,["Action","Drame"],"Terminé",48,"Ken Kaneki mène une vie ordinaire jusqu'à une rencontre qui bouleverse son existence. Il découvre le monde des goules, des êtres qui doivent se nourrir de chair humaine, et tente de trouver sa place entre deux univers."],
["JoJo's Bizarre Adventure",9.2,["Action","Aventure"],"En cours",190,"La famille Joestar traverse plusieurs générations d'aventures extraordinaires. Chaque partie suit un nouveau héros confronté à des ennemis puissants, des capacités surnaturelles et des combats stratégiques."],
["Psycho-Pass",8.8,["Action","Drame"],"Terminé",41,"Dans un futur où un système mesure la probabilité qu'une personne commette un crime, Akane Tsunemori rejoint la police. Elle découvre les limites d'une société qui confie ses décisions à une technologie."],
["Monster",9.4,["Drame","Mystère"],"Terminé",74,"Le docteur Kenzo Tenma sauve la vie d'un jeune garçon plutôt que celle d'un homme influent. Des années plus tard, il découvre que cette décision est liée à une série d'événements inquiétants."],
["Gintama",9.0,["Action","Comédie"],"Terminé",367,"Dans un Japon où des extraterrestres ont bouleversé la société, Gintoki Sakata accepte toutes sortes de petits travaux avec ses amis. Leurs aventures alternent humour, parodie et histoires plus sérieuses."],
["Cowboy Bebop",9.2,["Action","Aventure"],"Terminé",26,"Dans le futur, Spike Spiegel et son équipage voyagent dans l'espace à bord du Bebop. Ils poursuivent des criminels pour gagner leur vie, tout en étant rattrapés par leur passé."],
["Samurai Champloo",8.9,["Action","Aventure"],"Terminé",26,"Fuu, une jeune serveuse, part à la recherche d'un mystérieux samouraï. Elle voyage avec Mugen et Jin, deux combattants aux styles opposés, dans un Japon inspiré de l'époque Edo."],
["Akame ga Kill!",8.4,["Action","Drame"],"Terminé",24,"Tatsumi arrive dans la capitale avec l'espoir d'aider son village. Il découvre la corruption de l'empire et rejoint Night Raid, un groupe qui lutte contre le pouvoir en place."],
["Fate/Zero",9.0,["Action","Fantastique"],"Terminé",25,"Sept mages participent à une guerre secrète pour obtenir le Saint Graal. Chacun invoque un héros légendaire et doit former une alliance pour remporter cette compétition dangereuse."],
["Fate/stay night: Unlimited Blade Works",8.9,["Action","Fantastique"],"Terminé",26,"Shirou Emiya est entraîné dans une guerre entre mages qui invoquent des héros historiques. Avec Saber et ses alliés, il tente de comprendre les règles de cette bataille."],
["Made in Abyss",8.8,["Aventure","Drame"],"En cours",25,"Riko rêve d'explorer un immense gouffre rempli de mystères. Accompagnée de Reg, un garçon robotique, elle descend dans les profondeurs à la recherche de sa mère."],
["Mushoku Tensei",8.8,["Aventure","Fantastique"],"En cours",48,"Un homme obtient une seconde chance dans un monde fantastique où la magie existe. Sous le nom de Rudeus Greyrat, il apprend la magie et tente de construire une vie différente."],
["That Time I Got Reincarnated as a Slime",8.7,["Action","Fantastique"],"En cours",72,"Après sa mort, Satoru Mikami renaît sous la forme d'un slime dans un monde fantastique. Il rencontre des créatures variées et fonde progressivement une nation où différentes espèces peuvent vivre ensemble."],
["KonoSuba",8.7,["Aventure","Comédie"],"En cours",31,"Kazuma est transporté dans un monde fantastique et doit former un groupe pour accomplir des quêtes. Ses compagnons possèdent des talents particuliers, mais leurs personnalités rendent chaque mission imprévisible."],
["No Game No Life",8.5,["Aventure","Fantastique"],"Terminé",12,"Sora et Shiro sont deux joueurs exceptionnels transportés dans un monde où les conflits se règlent par des jeux. Ils décident de défier les différentes civilisations pour atteindre le sommet."],
["The Eminence in Shadow",8.6,["Action","Comédie"],"En cours",32,"Cid rêve de devenir une puissance mystérieuse agissant dans l'ombre. Après sa réincarnation dans un monde fantastique, il crée une organisation secrète sans savoir à quel point ses histoires deviennent réelles."],
["Hell's Paradise",8.7,["Action","Fantastique"],"En cours",13,"Gabimaru, un ninja condamné, reçoit une mission qui pourrait lui rendre sa liberté. Il doit explorer une île mystérieuse avec d'autres condamnés pour trouver un élixir légendaire."],
["Blue Exorcist",8.5,["Action","Fantastique"],"En cours",37,"Rin Okumura découvre qu'il est le fils de Satan. Refusant de suivre le destin prévu pour lui, il décide de devenir exorciste et d'apprendre à maîtriser ses pouvoirs."],
["Noragami",8.6,["Action","Fantastique"],"Terminé",25,"Yato est un dieu sans sanctuaire qui rêve de devenir célèbre. Avec Hiyori et Yukine, il accomplit différentes missions et découvre les liens qui unissent les dieux, les humains et les esprits."],
["Soul Eater",8.6,["Action","Fantastique"],"Terminé",51,"À l'académie Shibusen, des élèves apprennent à combattre les créatures maléfiques. Maka et son arme Soul travaillent ensemble pour atteindre le rang de Death Scythe."],
["D.Gray-man",8.5,["Action","Fantastique"],"En cours",103,"Allen Walker rejoint une organisation d'exorcistes qui lutte contre le Comte Millénaire et ses Akuma. Grâce à son pouvoir spécial, il protège l'humanité et découvre les secrets de son organisation."],
["The Disastrous Life of Saiki K.",8.8,["Comédie"],"Terminé",56,"Kusuo Saiki possède de nombreux pouvoirs psychiques, mais souhaite simplement vivre tranquillement. Ses camarades excentriques compliquent constamment ses tentatives de rester discret."],
["Grand Blue",8.7,["Comédie"],"En cours",24,"Iori Kitahara commence ses études universitaires près de la mer et rejoint un club de plongée. Il découvre une bande d'étudiants excentriques et vit des aventures comiques."],
["Bocchi the Rock!",8.9,["Comédie","Drame"],"Terminé",12,"Hitori Gotoh est une guitariste talentueuse mais très timide. Lorsqu'elle rejoint un groupe de musique, elle doit apprendre à jouer avec les autres et à surmonter sa peur de la scène."],
["Oshi no Ko",9.0,["Drame","Fantastique"],"En cours",24,"Dans le monde du spectacle japonais, deux enfants découvrent les coulisses de l'industrie des idoles. Leur parcours les conduit à comprendre les ambitions, les secrets et les difficultés du milieu artistique."],
["Your Name",9.2,["Drame","Fantastique"],"Terminé",1,"Mitsuha et Taki découvrent qu'ils échangent mystérieusement leurs corps. Malgré la distance qui les sépare, ils tentent de comprendre ce phénomène et de se retrouver."],
["A Silent Voice",9.3,["Drame"],"Terminé",1,"Shoya Ishida cherche à réparer les erreurs de son enfance après avoir blessé une camarade sourde, Shoko Nishimiya. Leur rencontre lui donne l'occasion d'apprendre à écouter et à changer."],
["Weathering With You",8.8,["Drame","Fantastique"],"Terminé",1,"Hodaka arrive à Tokyo et rencontre Hina, une jeune fille capable d'influencer la météo. Leur amitié se développe dans une ville où la pluie semble ne jamais vouloir s'arrêter."],
["Spirited Away",9.4,["Aventure","Fantastique"],"Terminé",1,"Chihiro entre dans un monde peuplé d'esprits après que ses parents ont été transformés. Pour les sauver, elle doit travailler dans un établissement dirigé par la mystérieuse Yubaba."],
["Howl's Moving Castle",9.2,["Aventure","Fantastique"],"Terminé",1,"Sophie est transformée en vieille femme par une sorcière. Elle trouve refuge dans le château ambulant du magicien Hauru et découvre un monde rempli de magie et de secrets."],
["Princess Mononoke",9.3,["Aventure","Fantastique"],"Terminé",1,"Ashitaka part à la recherche d'un remède après avoir été touché par une malédiction. Il se retrouve au cœur d'un conflit entre les humains qui exploitent la forêt et les esprits qui la protègent."],
["Cyberpunk: Edgerunners",8.7,["Action","Drame"],"Terminé",10,"Dans Night City, David Martinez tente de survivre dans une société dominée par les technologies et les grandes entreprises. Il rejoint un groupe de mercenaires appelés edgerunners."],
["Pluto",9.0,["Drame","Mystère"],"Terminé",8,"Dans un futur où humains et robots cohabitent, le détective Gesicht enquête sur une série de crimes visant des robots et des humains célèbres. Son enquête révèle une histoire complexe."],
["86 Eighty-Six",8.9,["Action","Drame"],"Terminé",23,"La République de San Magnolia affirme combattre sans pertes grâce à des machines autonomes. En réalité, les pilotes appelés Eighty-Six sont des humains envoyés au combat. Lena découvre leur situation."],
["Heavenly Delusion",8.7,["Aventure","Mystère"],"En cours",13,"Dans un monde bouleversé, Maru et Kiruko voyagent à travers des villes abandonnées à la recherche d'un lieu appelé le Paradis. En parallèle, des enfants vivent dans un établissement mystérieux."],
["Ranking of Kings",8.8,["Aventure","Fantastique"],"Terminé",23,"Bojji est un jeune prince qui ne peut ni entendre ni parler. Malgré les moqueries, il rêve de devenir un grand roi. Avec son compagnon Kage, il entreprend un voyage qui changera son destin."],
["Tower of God",8.5,["Action","Aventure"],"En cours",26,"Bam entre dans une mystérieuse tour pour retrouver Rachel. Chaque étage propose des épreuves difficiles et des rencontres avec des personnages aux ambitions différentes."],
["Bungo Stray Dogs",8.7,["Action","Fantastique"],"En cours",61,"Atsushi Nakajima rejoint l'Agence des Détectives Armés, un groupe dont les membres possèdent des pouvoirs surnaturels. Ils affrontent différentes organisations dans la ville de Yokohama."],
["Great Pretender",8.7,["Aventure","Comédie"],"Terminé",23,"Makoto Edamura se considère comme un escroc talentueux. Après avoir rencontré Laurent Thierry, il rejoint une équipe spécialisée dans des arnaques complexes visant des personnes puissantes."],
["Moriarty the Patriot",8.7,["Drame","Mystère"],"Terminé",24,"Dans l'Angleterre victorienne, William James Moriarty souhaite transformer une société profondément inégalitaire. Ses plans le conduisent à croiser la route du célèbre Sherlock Holmes."],
["Fruits Basket",9.0,["Drame","Fantastique"],"Terminé",63,"Tohru Honda découvre le secret de la famille Soma : certains de ses membres se transforment en animaux du zodiaque chinois lorsqu'ils sont étreints. Elle apprend à les connaître et à les aider."],
["Toradora!",8.7,["Comédie","Drame"],"Terminé",25,"Ryuuji Takasu et Taiga Aisaka décident de s'entraider pour se rapprocher des personnes qu'ils aiment. Leur relation évolue au fil des événements du lycée."],
["Horimiya",8.8,["Comédie","Drame"],"Terminé",13,"À l'école, Kyoko Hori semble parfaite et Izumi Miyamura paraît discret. En dehors des cours, ils découvrent leurs véritables personnalités et développent une relation inattendue."],
["Clannad",8.8,["Drame","Comédie"],"Terminé",23,"Tomoya Okazaki rencontre Nagisa Furukawa et l'aide à réaliser son rêve de relancer le club de théâtre. Leur histoire explore l'amitié, la famille et les changements de la vie."],
["Anohana",9.0,["Drame"],"Terminé",11,"Un groupe d'amis d'enfance s'est éloigné après un événement tragique. Des années plus tard, l'apparition de Menma les réunit et les pousse à faire face à leurs souvenirs."],
["Angel Beats!",8.6,["Action","Drame"],"Terminé",13,"Otonashi se réveille dans un établissement mystérieux où des jeunes combattent une mystérieuse jeune fille. Il découvre progressivement les histoires et les regrets des autres élèves."],
["Kimi ni Todoke",8.5,["Comédie","Drame"],"Terminé",38,"Sawako Kuronuma est une lycéenne timide souvent mal comprise par ses camarades. Sa rencontre avec Kazehaya l'aide à se faire des amis et à prendre confiance en elle."],
["The Ancient Magus' Bride",8.6,["Fantastique","Drame"],"En cours",48,"Chise découvre un monde peuplé de créatures magiques après avoir rencontré Elias, un mystérieux magicien. Elle apprend à comprendre ses capacités et les règles de cet univers."],
["Wotakoi: Love Is Hard for Otaku",8.2,["Comédie"],"Terminé",11,"Narumi et Hirotaka sont deux adultes passionnés de culture geek. Ils commencent une relation et découvrent comment concilier travail, amitié et passions personnelles."],
["Laid-Back Camp",8.5,["Aventure","Comédie"],"En cours",37,"Rin aime camper seule dans des paysages tranquilles. Sa rencontre avec Nadeshiko et les membres du club de plein air lui fait découvrir le plaisir des sorties en groupe."]
];

// ======================================
// 2. CONVERSION DES DONNEES
// ======================================

const animeData = animeList.map((item, index) => ({
    id: index + 1,
    title: item[0],
    rating: item[1],
    genres: item[2],
    status: item[3],
    episodes: item[4],
    description: item[5],
    image: "",
    banner: ""
}));

// ======================================
// 3. ALIAS ANILIST
// ======================================

const aliases = {
    "Attack on Titan":["Shingeki no Kyojin"],
    "Demon Slayer":["Kimetsu no Yaiba"],
    "Frieren":["Sousou no Frieren"],
    "The Promised Neverland":["Yakusoku no Neverland"],
    "My Hero Academia":["Boku no Hero Academia"],
    "Re:Zero":["Re:Zero kara Hajimeru Isekai Seikatsu"],
    "The Rising of the Shield Hero":["Tate no Yuusha no Nariagari"],
    "Your Lie in April":["Shigatsu wa Kimi no Uso"],
    "Erased":["Boku dake ga Inai Machi"],
    "Parasyte":["Kiseijuu: Sei no Kakuritsu"],
    "The Seven Deadly Sins":["Nanatsu no Taizai"],
    "Food Wars!":["Shokugeki no Souma"],
    "The Apothecary Diaries":["Kusuriya no Hitorigoto"],
    "Delicious in Dungeon":["Dungeon Meshi"],
    "Classroom of the Elite":["Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e"],
    "Kaguya-sama: Love Is War":["Kaguya-sama wa Kokurasetai"],
    "Steins;Gate":["Steins Gate"],
    "Code Geass":["Code Geass: Hangyaku no Lelouch"],
    "Berserk":["Kenpuu Denki Berserk"],
    "Hellsing Ultimate":["Hellsing"],
    "Assassination Classroom":["Ansatsu Kyoushitsu"],
    "Kuroko's Basketball":["Kuroko no Basket"],
    "Magi":["Magi: The Labyrinth of Magic"],
    "Naruto Shippuden":["Naruto: Shippuuden"],
    "Tokyo Ghoul":["Tokyo Kushu"],
    "JoJo's Bizarre Adventure":["JoJo no Kimyou na Bouken"],
    "Psycho-Pass":["Psycho Pass"],
    "Fate/stay night: Unlimited Blade Works":["Fate/stay night: Unlimited Blade Works"],
    "That Time I Got Reincarnated as a Slime":["Tensei shitara Slime Datta Ken"],
    "Hell's Paradise":["Jigokuraku"],
    "Blue Exorcist":["Ao no Exorcist"],
    "D.Gray-man":["D Gray-man"],
    "The Disastrous Life of Saiki K.":["Saiki Kusuo no Psi-nan"],
    "Bocchi the Rock!":["Bocchi the Rock"],
    "Your Name":["Kimi no Na wa"],
    "A Silent Voice":["Koe no Katachi"],
    "Weathering With You":["Tenki no Ko"],
    "Spirited Away":["Sen to Chihiro no Kamikakushi"],
    "Howl's Moving Castle":["Howl no Ugoku Shiro"],
    "Princess Mononoke":["Mononoke Hime"],
    "Cyberpunk: Edgerunners":["Cyberpunk Edgerunners"],
    "86 Eighty-Six":["86"],
    "Heavenly Delusion":["Tengoku Daimakyou"],
    "Ranking of Kings":["Ousama Ranking"],
    "Tower of God":["Kami no Tou"],
    "Bungo Stray Dogs":["Bungou Stray Dogs"],
    "Great Pretender":["Great Pretender"],
    "Moriarty the Patriot":["Yuukoku no Moriarty"],
    "Fruits Basket":["Furuba"],
    "Toradora!":["Toradora"],
    "Horimiya":["Hori-san to Miyamura-kun"],
    "Anohana":["Ano Hi Mita Hana no Namae wo Bokutachi wa Mada Shiranai"],
    "Kimi ni Todoke":["Kimi ni Todoke: From Me to You"],
    "The Ancient Magus' Bride":["Mahoutsukai no Yome"],
    "Wotakoi: Love Is Hard for Otaku":["Wotaku ni Koi wa Muzukashii"],
    "Laid-Back Camp":["Yuru Camp"]
};

// ======================================
// 4. ELEMENTS HTML
// ======================================

const getElement = id => document.getElementById(id);

const animeGrid = getElement("animeGrid");
const favoriteGrid = getElement("favoriteGrid");
const topList = getElement("topList");
const searchInput = getElement("searchInput");
const homePage = getElement("homePage");
const detailsPage = getElement("detailsPage");

let selectedGenre = "Tous";
let currentAnimeId = null;

// ======================================
// 5. NOTES PERSONNELLES
// ======================================

const RATINGS_KEY = "animeverseUserRatingsV1";
let userRatings = {};

try {
    userRatings = JSON.parse(localStorage.getItem(RATINGS_KEY) || "{}");
    if (!userRatings || typeof userRatings !== "object") userRatings = {};
} catch (error) {
    userRatings = {};
}

function saveRatings() {
    localStorage.setItem(RATINGS_KEY, JSON.stringify(userRatings));
}

function getUserRating(anime) {
    return Number(userRatings[anime.title]) || 0;
}

function setUserRating(animeId, rating) {
    const anime = animeData.find(item => item.id === animeId);
    if (!anime || rating < 1 || rating > 5) return;

    userRatings[anime.title] = rating;
    saveRatings();
    displayAnimes();
    updateFavorites();

    if (getElement("animeverseFeatures")) renderExtraFeatures(anime);
}

function removeUserRating(animeId) {
    const anime = animeData.find(item => item.id === animeId);
    if (!anime) return;

    delete userRatings[anime.title];
    saveRatings();
    displayAnimes();
    updateFavorites();
    renderExtraFeatures(anime);
}

// ======================================
// 6. FAVORIS
// ======================================

let favorites = [];

try {
    favorites = JSON.parse(localStorage.getItem("animeverseFavorites") || "[]");
    if (!Array.isArray(favorites)) favorites = [];
    favorites = favorites.filter(id => animeData.some(anime => anime.id === id));
} catch (error) {
    favorites = [];
}

function saveFavorites() {
    localStorage.setItem("animeverseFavorites", JSON.stringify(favorites));
    const count = getElement("favoriteCount");
    if (count) count.textContent = favorites.length;
}

// ======================================
// 7. CACHE IMAGES
// ======================================

const IMAGE_CACHE_KEY = "animeverseImagesV2";
let imageCache = {};

try {
    imageCache = JSON.parse(localStorage.getItem(IMAGE_CACHE_KEY) || "{}");
    if (!imageCache || typeof imageCache !== "object") imageCache = {};
} catch (error) {
    imageCache = {};
}

function saveImageCache() {
    try {
        localStorage.setItem(IMAGE_CACHE_KEY, JSON.stringify(imageCache));
    } catch (error) {
        console.warn("Impossible de sauvegarder le cache.");
    }
}

// ======================================
// 8. OUTILS
// ======================================

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function normalizeTitle(title) {
    return (title || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "");
}

function titleMatches(media, searchTitle, originalTitle) {
    const titles = [
        media.title?.english,
        media.title?.romaji,
        media.title?.native
    ].filter(Boolean);

    const wanted = [
        normalizeTitle(searchTitle),
        normalizeTitle(originalTitle)
    ];

    return titles.some(title => wanted.includes(normalizeTitle(title)));
}

// ======================================
// 9. ANILIST
// ======================================

let lastRequestTime = 0;

async function waitForAniList() {
    const delay = Math.max(0, 1500 - (Date.now() - lastRequestTime));
    if (delay > 0) await wait(delay);
    lastRequestTime = Date.now();
}

async function searchAniList(title) {
    const query = `
        query ($search: String!) {
            Media(search: $search, type: ANIME, isAdult: false) {
                title {
                    english
                    romaji
                    native
                }
                coverImage {
                    extraLarge
                    large
                }
                bannerImage
            }
        }
    `;

    for (let attempt = 1; attempt <= 3; attempt++) {
        await waitForAniList();

        try {
            const response = await fetch("https://graphql.anilist.co", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    query,
                    variables: { search: title }
                })
            });

            if (response.status === 429) {
                await wait(attempt * 15000);
                continue;
            }

            if (!response.ok) throw new Error("HTTP " + response.status);

            const result = await response.json();
            return result.data?.Media || null;

        } catch (error) {
            console.warn("AniList :", error.message);
            if (attempt === 3) return null;
            await wait(attempt * 5000);
        }
    }

    return null;
}

async function fetchAnimeImage(anime) {
    const cached = imageCache[anime.title];

    if (cached && cached.image) {
        anime.image = cached.image;
        anime.banner = cached.banner || "";
        return true;
    }

    const terms = [anime.title, ...(aliases[anime.title] || [])];

    for (const term of terms) {
        const media = await searchAniList(term);
        if (!media) continue;

        const image = media.coverImage?.extraLarge || media.coverImage?.large;

        if (!image || !titleMatches(media, term, anime.title)) continue;

        anime.image = image;
        anime.banner = media.bannerImage || "";

        imageCache[anime.title] = {
            image: anime.image,
            banner: anime.banner
        };

        saveImageCache();
        return true;
    }

    return false;
}

async function loadAnimeImages() {
    console.log("Chargement des 100 affiches...");

    for (const anime of animeData) {
        if (!anime.image) await fetchAnimeImage(anime);

        displayAnimes();
        displayTop10();
        updateFavorites();

        if (currentAnimeId === anime.id) updateDetailsImages(anime);
    }

    console.log("Chargement des images terminé !");
}

// ======================================
// 10. CARTES ANIME
// ======================================

function createAnimeCard(anime) {
    const isFavorite = favorites.includes(anime.id);
    const personalRating = getUserRating(anime);

    const poster = anime.image
        ? `<img src="${anime.image}" alt="Affiche de ${anime.title}" loading="lazy">`
        : `<div class="poster-placeholder">${anime.title}</div>`;

    return `
        <article class="anime-card" onclick="showAnime(${anime.id})">
            <div class="poster-wrap">
                ${poster}
                <span class="rating">★ ${anime.rating}</span>
                <button class="favorite-button ${isFavorite ? "selected" : ""}"
                    onclick="toggleFavorite(event,${anime.id})">
                    ${isFavorite ? "♥" : "♡"}
                </button>
            </div>
            <div class="card-info">
                <h3>${anime.title}</h3>
                <p>${anime.genres.join(" • ")}</p>
                <p class="personal-rating">
                    ${personalRating ? "Ta note : ★ " + personalRating + "/5" : "Pas encore noté"}
                </p>
            </div>
        </article>
    `;
}

// ======================================
// 11. CATALOGUE ET RECHERCHE
// ======================================

function displayAnimes() {
    if (!animeGrid || !searchInput) return;

    const searchText = searchInput.value.toLowerCase().trim();

    const filtered = animeData.filter(anime => {
        const matchesSearch = anime.title.toLowerCase().includes(searchText);
        const matchesGenre = selectedGenre === "Tous" || anime.genres.includes(selectedGenre);
        return matchesSearch && matchesGenre;
    });

    animeGrid.innerHTML = filtered.map(createAnimeCard).join("");

    const empty = getElement("emptySearch");
    if (empty) empty.hidden = filtered.length !== 0;
}

if (searchInput) searchInput.addEventListener("input", displayAnimes);

// ======================================
// 12. FILTRES
// ======================================

document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-button")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");
        selectedGenre = button.dataset.genre || "Tous";
        displayAnimes();
    });
});

// ======================================
// 13. TOP 10
// ======================================

function displayTop10() {
    if (!topList) return;

    const sorted = [...animeData]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 10);

    topList.innerHTML = sorted.map((anime, index) => `
        <article class="ranking-item" onclick="showAnime(${anime.id})">
            <span class="rank-number">${String(index + 1).padStart(2, "0")}</span>
            ${anime.image
                ? `<img src="${anime.image}" alt="${anime.title}" loading="lazy">`
                : `<div class="poster-placeholder">${anime.title}</div>`}
            <div class="rank-info">
                <h3>${anime.title}</h3>
                <p>${anime.genres.join(" • ")}</p>
            </div>
            <span class="rank-rating">★ ${anime.rating}</span>
        </article>
    `).join("");
}

// ======================================
// 14. FAVORIS
// ======================================

function toggleFavorite(event, id) {
    event.stopPropagation();

    favorites = favorites.includes(id)
        ? favorites.filter(item => item !== id)
        : [...favorites, id];

    saveFavorites();
    displayAnimes();
    updateFavorites();

    if (currentAnimeId === id) updateDetailsFavoriteButton();
}

function updateFavorites() {
    if (!favoriteGrid) return;

    const favoriteAnimes = animeData.filter(anime => favorites.includes(anime.id));
    favoriteGrid.innerHTML = favoriteAnimes.map(createAnimeCard).join("");

    const empty = getElement("emptyFavorites");
    if (empty) empty.hidden = favoriteAnimes.length !== 0;
}

// ======================================
// 15. IMAGES DES DETAILS
// ======================================

function updateDetailsImages(anime) {
    const image = getElement("detailsImage");
    const banner = getElement("detailsBanner");

    if (image) {
        if (anime.image) image.src = anime.image;
        else image.removeAttribute("src");
    }

    if (banner) {
        banner.style.backgroundImage = anime.banner
            ? `url("${anime.banner}")`
            : "none";
    }
}

// ======================================
// 16. NOTES ET PLATEFORMES
// ======================================

function createFeaturePanel() {
    if (!detailsPage) return null;

    let panel = getElement("animeverseFeatures");
    if (panel) return panel;

    panel = document.createElement("section");
    panel.id = "animeverseFeatures";
    panel.style.cssText = `
        margin:25px 0;
        padding:22px;
        background:#171326;
        border:1px solid #7545b8;
        border-radius:14px;
        color:white;
    `;

    const description = getElement("detailsDescription");

    if (description && description.parentElement) {
        description.parentElement.insertAdjacentElement("afterend", panel);
    } else {
        detailsPage.appendChild(panel);
    }

    return panel;
}

function renderExtraFeatures(anime) {
    const panel = createFeaturePanel();
    if (!panel) return;

    const currentRating = getUserRating(anime);

    const stars = [1, 2, 3, 4, 5].map(number => `
        <button type="button" class="user-star"
            data-rating="${number}"
            aria-label="Donner ${number} étoiles"
            style="background:none;border:none;cursor:pointer;font-size:32px;
            color:${number <= currentRating ? "#ffc83d" : "#777"};padding:3px;">
            ★
        </button>
    `).join("");

    const searchUrl = "https://www.google.com/search?q=" +
        encodeURIComponent(anime.title + " où regarder au Maroc plateformes officielles");

    panel.innerHTML = `
        <div style="margin-bottom:25px;">
            <h2 style="margin-bottom:10px;">⭐ Ta note personnelle</h2>
            <p style="margin-bottom:10px;">Donne une note à cet anime de 1 à 5 étoiles.</p>
            <div id="ratingStars">${stars}</div>
            <p id="ratingText" style="margin-top:8px;">
                ${currentRating
                    ? "Tu as donné " + currentRating + "/5 étoiles."
                    : "Tu n'as pas encore noté cet anime."}
            </p>
            ${currentRating ? `
                <button id="removeRatingButton" type="button"
                    style="margin-top:8px;padding:9px 14px;border:1px solid #a78bfa;
                    border-radius:8px;background:transparent;color:white;cursor:pointer;">
                    Effacer ma note
                </button>
            ` : ""}
        </div>

        <hr style="border:0;border-top:1px solid #51436c;margin:20px 0;">

        <div>
            <h2 style="margin-bottom:10px;">📺 Où regarder ${anime.title} ?</h2>
            <p style="margin-bottom:14px;">
                Consulte les plateformes officielles et leur disponibilité au Maroc.
                Le catalogue peut changer selon le pays.
            </p>
            <a href="${searchUrl}" target="_blank" rel="noopener noreferrer"
                style="display:inline-block;padding:12px 18px;border-radius:9px;
                background:#8b5cf6;color:white;text-decoration:none;font-weight:bold;">
                🔎 Trouver les plateformes
            </a>
            <p style="font-size:12px;margin-top:12px;color:#b8accd;">
                Vérifie que le résultat mène à un service officiel disponible dans ton pays.
            </p>
        </div>
    `;

    panel.querySelectorAll(".user-star").forEach(button => {
        button.addEventListener("click", () => {
            setUserRating(anime.id, Number(button.dataset.rating));
        });
    });

    const removeButton = getElement("removeRatingButton");

    if (removeButton) {
        removeButton.addEventListener("click", () => removeUserRating(anime.id));
    }
}

// ======================================
// 17. PAGE DETAILS
// ======================================

function showAnime(id) {
    const anime = animeData.find(item => item.id === id);
    if (!anime || !homePage || !detailsPage) return;

    currentAnimeId = id;
    homePage.hidden = true;
    detailsPage.hidden = false;

    updateDetailsImages(anime);

    const fields = {
        detailsTitle: anime.title,
        detailsRating: "★ " + anime.rating,
        detailsStatus: anime.status,
        detailsEpisodes: anime.episodes + " épisodes",
        detailsDescription: anime.description
    };

    Object.entries(fields).forEach(([id, value]) => {
        const element = getElement(id);
        if (element) element.textContent = value;
    });

    const genres = getElement("detailsGenres");

    if (genres) {
        genres.innerHTML = anime.genres.map(genre => `<span>${genre}</span>`).join("");
    }

    updateDetailsFavoriteButton();
    renderExtraFeatures(anime);

    window.scrollTo({ top:0, behavior:"smooth" });
}

// ======================================
// 18. FAVORI DANS LES DETAILS
// ======================================

function updateDetailsFavoriteButton() {
    const button = getElement("detailsFavorite");

    if (button) {
        button.textContent = favorites.includes(currentAnimeId)
            ? "♥ Retirer des favoris"
            : "☆ Ajouter aux favoris";
    }
}

const detailsFavorite = getElement("detailsFavorite");

if (detailsFavorite) {
    detailsFavorite.addEventListener("click", () => {
        if (currentAnimeId === null) return;

        favorites = favorites.includes(currentAnimeId)
            ? favorites.filter(id => id !== currentAnimeId)
            : [...favorites, currentAnimeId];

        saveFavorites();
        updateFavorites();
        displayAnimes();
        updateDetailsFavoriteButton();
    });
}

// ======================================
// 19. RETOUR A L'ACCUEIL
// ======================================

function backToHome() {
    if (!homePage || !detailsPage) return;

    detailsPage.hidden = true;
    homePage.hidden = false;
    currentAnimeId = null;

    window.scrollTo({ top:0, behavior:"smooth" });
}

const backButton = getElement("backButton");

if (backButton) backButton.addEventListener("click", backToHome);

// ======================================
// 20. MENU MOBILE
// ======================================

const menuButton = getElement("menuButton");

if (menuButton) {
    menuButton.addEventListener("click", () => {
        const nav = document.querySelector(".navbar nav");
        if (nav) nav.classList.toggle("open");
    });
}

document.querySelectorAll(".navbar nav a").forEach(link => {
    link.addEventListener("click", () => {
        const nav = document.querySelector(".navbar nav");
        if (nav) nav.classList.remove("open");
    });
});

// ======================================
// 21. INITIALISATION
// ======================================

function initializeWebsite() {
    const count = getElement("animeCount");

    if (count) count.textContent = animeData.length;

    saveFavorites();

    animeData.forEach(anime => {
        const cached = imageCache[anime.title];

        if (cached) {
            anime.image = cached.image || "";
            anime.banner = cached.banner || "";
        }
    });

    // Masquer les anciennes sections de lecteur
    const episodeList = getElement("episodeList");
    const playerSection = getElement("playerSection");

    if (episodeList) {
        const section = episodeList.closest("section");
        if (section) section.hidden = true;
        else episodeList.hidden = true;
    }

    if (playerSection) playerSection.hidden = true;

    displayAnimes();
    displayTop10();
    updateFavorites();

    loadAnimeImages();
}

initializeWebsite();
