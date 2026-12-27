// Fichier produit par Outils/preparer_web.py à partir de l'appli. Ne pas modifier à la main.
const REGLAGES = {
 "dureeBase": 300,
 "dureeMax": 420,
 "dureeFinale": 60,
 "multiplicateurFinal": 2,
 "bonusOeuvre": 8,
 "bonusParSerie": 4,
 "bonusOeuvreMax": 20,
 "pointsParSerie": 0.25,
 "pointsParSeconde": 5,
 "delaiInactivite": 8,
 "dureeTremblement": 1.4,
 "niveauxParMonde": 15,
 "premierNiveauAvecRegle": 5,
 "delaiVague": 26,
 "delaiTourbillon": 32,
 "delaiRotation": 15,
 "preavis": 2.5,
 "debutSable": 12,
 "dureeSable": 30,
 "dureeIntro": 2.6,
 "dureeFete": 2.4,
 "dureeVisiteurs": 6.5,
 "dureePhrase": 4,
 "delaiBavardage": 13,
 "paliers": [
  {
   "taille": 3,
   "melange": 6,
   "points": 100,
   "tempsRapide": 20
  },
  {
   "taille": 3,
   "melange": 10,
   "points": 150,
   "tempsRapide": 30
  },
  {
   "taille": 3,
   "melange": 18,
   "points": 200,
   "tempsRapide": 40
  },
  {
   "taille": 3,
   "melange": 30,
   "points": 250,
   "tempsRapide": 60
  },
  {
   "taille": 3,
   "melange": 60,
   "points": 300,
   "tempsRapide": 60
  },
  {
   "taille": 4,
   "melange": 20,
   "points": 400,
   "tempsRapide": 75
  },
  {
   "taille": 4,
   "melange": 40,
   "points": 500,
   "tempsRapide": 110
  },
  {
   "taille": 4,
   "melange": 80,
   "points": 600,
   "tempsRapide": 130
  }
 ],
 "niveaux": [
  {
   "taille": 3,
   "melange": 6,
   "desordreMin": 4,
   "troisEtoiles": 20,
   "deuxEtoiles": 45
  },
  {
   "taille": 3,
   "melange": 8,
   "desordreMin": 6,
   "troisEtoiles": 25,
   "deuxEtoiles": 55
  },
  {
   "taille": 3,
   "melange": 12,
   "desordreMin": 6,
   "troisEtoiles": 35,
   "deuxEtoiles": 75
  },
  {
   "taille": 3,
   "melange": 16,
   "desordreMin": 8,
   "troisEtoiles": 45,
   "deuxEtoiles": 90
  },
  {
   "taille": 3,
   "melange": 22,
   "desordreMin": 8,
   "troisEtoiles": 55,
   "deuxEtoiles": 110
  },
  {
   "taille": 3,
   "melange": 10,
   "desordreMin": 6,
   "troisEtoiles": 45,
   "deuxEtoiles": 90
  },
  {
   "taille": 3,
   "melange": 14,
   "desordreMin": 8,
   "troisEtoiles": 50,
   "deuxEtoiles": 100
  },
  {
   "taille": 3,
   "melange": 20,
   "desordreMin": 8,
   "troisEtoiles": 60,
   "deuxEtoiles": 120
  },
  {
   "taille": 3,
   "melange": 28,
   "desordreMin": 10,
   "troisEtoiles": 70,
   "deuxEtoiles": 140
  },
  {
   "taille": 3,
   "melange": 40,
   "desordreMin": 10,
   "troisEtoiles": 80,
   "deuxEtoiles": 160
  },
  {
   "taille": 4,
   "melange": 14,
   "desordreMin": 8,
   "troisEtoiles": 70,
   "deuxEtoiles": 150
  },
  {
   "taille": 4,
   "melange": 20,
   "desordreMin": 10,
   "troisEtoiles": 85,
   "deuxEtoiles": 180
  },
  {
   "taille": 4,
   "melange": 28,
   "desordreMin": 12,
   "troisEtoiles": 105,
   "deuxEtoiles": 220
  },
  {
   "taille": 4,
   "melange": 38,
   "desordreMin": 14,
   "troisEtoiles": 130,
   "deuxEtoiles": 270
  },
  {
   "taille": 4,
   "melange": 50,
   "desordreMin": 16,
   "troisEtoiles": 160,
   "deuxEtoiles": 330
  }
 ],
 "etoilesPourOuvrir": [
  0,
  12,
  26,
  41,
  56,
  72,
  88,
  104
 ],
 "taillesLibres": [
  3,
  4,
  5
 ],
 "melangeLibre": {
  "3": 40,
  "4": 110,
  "5": 220
 }
};
const PHRASES = {
 "accueil": [
  "Vous êtes le renfort ? Parfait. Moi, je tiens la lampe.",
  "Officiellement, tout va très bien.",
  "Je l'ai à peine dépoussiéré, ce cadre !",
  "J'ai fermé l'œil deux minutes. Deux !",
  "Ne touchez à rien. Enfin si. À tout."
 ],
 "flanerie": [
  "Prenez votre temps. J'ai débranché la pendule.",
  "Flânez, flânez. Je fais semblant de surveiller.",
  "Ici, on a le droit de reculer pour mieux voir.",
  "Pas de chrono. Que vous, l'œuvre et mes chaussons.",
  "Le musée est à vous. Enfin, presque."
 ],
 "debut": [
  "Minuit. Une nuit calme, hein ?",
  "Qui a encore joué aux chaises musicales ?",
  "Pas de panique. J'ai une lampe et du rouge à lèvres.",
  "On range tout, et personne ne saura rien."
 ],
 "nouvelle": [
  "Et celle-là, qui l'a mise en morceaux ?",
  "Au suivant ! Vite, mais délicatement.",
  "Ça, c'est un tableau. Ou une salade.",
  "Je me la rappelais plus… rangée.",
  "Oh, un puzzle. Ah non, un chef-d'œuvre."
 ],
 "bavardage": [
  "Ma lampe clignote. Moi aussi.",
  "Le règlement ne prévoit rien pour ça.",
  "Mon collègue de jour ne me croira jamais.",
  "Un café. Mon royaume pour un café.",
  "J'ai entendu un bruit. C'était mon ventre.",
  "Vous croyez que le coin va avec le coin ?",
  "J'avais demandé un poste tranquille.",
  "Chut… Les statues dorment.",
  "À gauche ! Non, l'autre gauche.",
  "Si on me demande, c'était comme ça en arrivant."
 ],
 "baille": [
  "Uuuaaah… Pardon. L'émotion.",
  "Je ne dors pas, j'inspecte mes paupières.",
  "Quelle heure est-il ? Non, ne dites rien.",
  "Aaaah… cinq minutes, juste cinq minutes."
 ],
 "reussite": [
  "Magnifique ! On dirait presque l'original !",
  "Olé ! Euh… chut, olé.",
  "Et voilà ! Comme si de rien n'était.",
  "J'en ai les boucles qui rebiquent !",
  "Je le note : « Rien à signaler ».",
  "Bravo ! Je vous prêterais bien ma casquette."
 ],
 "serie": [
  "Mais vous avez combien de mains ?!",
  "Doucement, vous allez réveiller les bustes !",
  "Quelle cadence ! J'ai le tournis !",
  "Encore une ! On ne vous arrête plus !"
 ],
 "fantome": [
  "Elle a bougé ! Je n'ai rien touché !",
  "Hé ! Reviens ici, toi !",
  "Quel tohu-bohu ! Même les cases s'en mêlent.",
  "Vous avez vu ça ? Dites-moi que vous avez vu ça.",
  "Courant d'air. Sûrement un courant d'air.",
  "Le tableau s'impatiente, je crois.",
  "Brrr… J'en ai la casquette qui tremble."
 ],
 "bloque": [
  "Celle-là est coincée. Comme mon dos.",
  "Il faut viser la ligne du trou !",
  "Non non, elle ne veut pas."
 ],
 "final": [
  "Le soleil ! Qui a allumé le soleil ?!",
  "J'entends des clés ! DES CLÉS !",
  "Plus vite ! Avec élégance, mais plus vite !",
  "Ils arrivent ! Tenez-vous droit !",
  "On respire. On respire. Je ne respire plus !"
 ],
 "embarras": [
  "Euh… C'est l'exposition temporaire.",
  "Installation contemporaine. Très contemporaine.",
  "Ne me regardez pas, je suis un décor."
 ],
 "triomphe": [
  "Rien à signaler, monsieur le directeur !",
  "Tout est en ordre. Je peux dormir ?",
  "Une nuit parfaitement ennuyeuse. Promis."
 ]
};
const MONDES = [
 {
  "id": 1,
  "nom": "Renaissance",
  "regle": "brume",
  "nomRegle": "La brume",
  "explication": "Les cases mal placées sont voilées de brume. Une case nette est à sa place.",
  "mot": "Le courant d'air a embué les vieux maîtres. « C'est du sfumato », dit Joséphine. Elle a lu ça sur un calendrier.",
  "symbole": "building.columns.fill"
 },
 {
  "id": 2,
  "nom": "Maîtres hollandais",
  "regle": "clairObscur",
  "nomRegle": "Le clair-obscur",
  "explication": "Seules les cases autour du trou sont éclairées. Déplacez le trou pour explorer le tableau.",
  "mot": "Les plombs ont sauté. Il ne reste que la lampe de Joséphine, et des piles achetées en promotion.",
  "symbole": "flashlight.on.fill"
 },
 {
  "id": 3,
  "nom": "Estampes japonaises",
  "regle": "vague",
  "nomRegle": "La vague",
  "explication": "De temps en temps, une vague emporte la rangée du trou. Les cases bleutées vont bouger !",
  "mot": "Le parquet est mouillé. Quelqu'un a laissé la Grande Vague ouverte, et Joséphine ne trouve pas le robinet.",
  "symbole": "water.waves"
 },
 {
  "id": 4,
  "nom": "Impressionnistes",
  "regle": "reflets",
  "nomRegle": "Les reflets",
  "explication": "La rangée du bas est un étang : les cases qui s'y trouvent apparaissent à l'envers.",
  "mot": "Un étang est apparu au pied des tableaux. Joséphine a posé un panneau « Baignade interdite ».",
  "symbole": "camera.macro"
 },
 {
  "id": 5,
  "nom": "Van Gogh et ses contemporains",
  "regle": "tourbillon",
  "nomRegle": "Le tourbillon",
  "explication": "De temps en temps, trois cases tournent autour du trou. Celles qui brillent vont tourner !",
  "mot": "Le ciel de la Nuit étoilée tourne pour de bon. Joséphine aussi, mais elle, c'est parce qu'elle valse.",
  "symbole": "hurricane"
 },
 {
  "id": 6,
  "nom": "Sculptures célèbres",
  "regle": "marbre",
  "nomRegle": "Le marbre",
  "explication": "La case cerclée d'or est en marbre : elle est à sa place et ne bouge jamais. Contournez-la !",
  "mot": "Ici, tout pèse trois tonnes. Le courant d'air a renoncé. Presque.",
  "symbole": "figure.stand"
 },
 {
  "id": 7,
  "nom": "Monuments du monde",
  "regle": "rotation",
  "nomRegle": "La Terre tourne",
  "explication": "Régulièrement, tout le tableau pivote d'un quart de tour. Les cases, elles, restent en ordre.",
  "mot": "Un tour du monde en une nuit, sans quitter le musée ni ses chaussons.",
  "symbole": "globe.europe.africa.fill"
 },
 {
  "id": 8,
  "nom": "Trésors antiques",
  "regle": "sable",
  "nomRegle": "Le sable",
  "explication": "Les cases oubliées s'ensablent. Touchez une case ou déplacez-la pour l'épousseter.",
  "mot": "La dernière salle. Des trésors de plusieurs milliers d'années, et beaucoup, beaucoup de sable.",
  "symbole": "hourglass"
 }
];
const OEUVRES = [
 {
  "id": "joconde",
  "titre": "La Joconde",
  "artiste": "Léonard de Vinci",
  "date": "vers 1503-1519",
  "lieu": "Musée du Louvre, Paris",
  "anecdote": "Volée en 1911 par un ancien employé du Louvre. Il l'a gardée deux ans chez lui, avant de se faire prendre en voulant la vendre.",
  "image": "joconde",
  "monde": 1
 },
 {
  "id": "rhinoceros",
  "titre": "Le Rhinocéros",
  "artiste": "Albrecht Dürer",
  "date": "1515",
  "lieu": "National Gallery of Art, Washington (exemplaire)",
  "anecdote": "Dürer n'a jamais vu de rhinocéros. Il s'est débrouillé avec une lettre et un croquis, d'où l'armure.",
  "image": "rhinoceros",
  "monde": 1
 },
 {
  "id": "naissance-venus",
  "titre": "La Naissance de Vénus",
  "artiste": "Sandro Botticelli",
  "date": "vers 1485",
  "lieu": "Galerie des Offices, Florence",
  "anecdote": "Deux morceaux de toile cousus ensemble. À l'époque, la toile était le choix économique : le bois coûtait plus cher.",
  "image": "naissance-venus",
  "monde": 1
 },
 {
  "id": "arnolfini",
  "titre": "Les Époux Arnolfini",
  "artiste": "Jan van Eyck",
  "date": "1434",
  "lieu": "National Gallery, Londres",
  "anecdote": "Au-dessus du miroir, le peintre a signé comme sur un mur : « Jan van Eyck était ici, 1434 ».",
  "image": "arnolfini",
  "monde": 1
 },
 {
  "id": "creation-adam",
  "titre": "La Création d'Adam",
  "artiste": "Michel-Ange",
  "date": "vers 1511",
  "lieu": "Chapelle Sixtine, Vatican",
  "anecdote": "En 1990, un médecin américain a remarqué que le grand manteau autour de Dieu a la forme d'un cerveau humain.",
  "image": "creation-adam",
  "monde": 1
 },
 {
  "id": "vertumne",
  "titre": "Vertumne",
  "artiste": "Giuseppe Arcimboldo",
  "date": "1591",
  "lieu": "Château de Skokloster, Suède",
  "anecdote": "Ce panier de fruits et de légumes est un portrait de l'empereur Rodolphe II, à qui le tableau fut offert.",
  "image": "vertumne",
  "monde": 1
 },
 {
  "id": "ambassadeurs",
  "titre": "Les Ambassadeurs",
  "artiste": "Hans Holbein le Jeune",
  "date": "1533",
  "lieu": "National Gallery, Londres",
  "anecdote": "La forme bizarre au sol est un crâne déformé. Il faut se placer tout au bord du tableau pour le voir à l'endroit.",
  "image": "ambassadeurs",
  "monde": 1
 },
 {
  "id": "preteur",
  "titre": "Le Prêteur et sa femme",
  "artiste": "Quentin Metsys",
  "date": "1514",
  "lieu": "Musée du Louvre, Paris",
  "anecdote": "Le petit miroir bombé, sur la table, reflète une fenêtre et un client qui n'apparaît nulle part ailleurs.",
  "image": "preteur",
  "monde": 1
 },
 {
  "id": "printemps",
  "titre": "Le Printemps",
  "artiste": "Sandro Botticelli",
  "date": "vers 1480",
  "lieu": "Galerie des Offices, Florence",
  "anecdote": "Un vrai jardin botanique : on y a identifié 500 plantes et environ 190 fleurs différentes.",
  "image": "printemps",
  "monde": 1
 },
 {
  "id": "tour-de-babel",
  "titre": "La Tour de Babel",
  "artiste": "Pieter Bruegel l'Ancien",
  "date": "1563",
  "lieu": "Kunsthistorisches Museum, Vienne",
  "anecdote": "Avec ses arches empilées, la tour de Bruegel rappelle volontairement le Colisée de Rome.",
  "image": "tour-de-babel",
  "monde": 1
 },
 {
  "id": "noces-cana",
  "titre": "Les Noces de Cana",
  "artiste": "Paul Véronèse",
  "date": "1562-1563",
  "lieu": "Musée du Louvre, Paris",
  "anecdote": "130 personnages à table ! Pour rapporter cette toile géante de Venise, les soldats français l'ont coupée, puis recousue à Paris.",
  "image": "noces-cana",
  "monde": 1
 },
 {
  "id": "ecole-athenes",
  "titre": "L'École d'Athènes",
  "artiste": "Raphaël",
  "date": "vers 1509-1511",
  "lieu": "Musées du Vatican",
  "anecdote": "Raphaël s'est glissé parmi les savants : son autoportrait se trouve à côté de Ptolémée.",
  "image": "ecole-athenes",
  "monde": 1
 },
 {
  "id": "chasseurs-neige",
  "titre": "Chasseurs dans la neige",
  "artiste": "Pieter Bruegel l'Ancien",
  "date": "1565",
  "lieu": "Kunsthistorisches Museum, Vienne",
  "anecdote": "Ce tableau fait partie d'une série sur les saisons. Le cinéaste Tarkovski l'a montré dans son film Solaris.",
  "image": "chasseurs-neige",
  "monde": 1
 },
 {
  "id": "proverbes",
  "titre": "Les Proverbes flamands",
  "artiste": "Pieter Bruegel l'Ancien",
  "date": "1559",
  "lieu": "Gemäldegalerie, Berlin",
  "anecdote": "Environ 120 proverbes y sont joués au pied de la lettre. Bon courage pour les trouver tous.",
  "image": "proverbes",
  "monde": 1
 },
 {
  "id": "jardin-des-delices",
  "titre": "Le Jardin des délices",
  "artiste": "Jérôme Bosch",
  "date": "vers 1490-1510",
  "lieu": "Musée du Prado, Madrid",
  "anecdote": "Ce triptyque fourmille de surprises : girafe, singe à dos d'éléphant et fraises géantes. Ici, le haut du panneau central.",
  "image": "jardin-des-delices",
  "monde": 1
 },
 {
  "id": "perle",
  "titre": "La Jeune Fille à la perle",
  "artiste": "Johannes Vermeer",
  "date": "vers 1665",
  "lieu": "Mauritshuis, La Haye",
  "anecdote": "Vendue deux florins aux enchères en 1881. Quant à la perle, un chercheur pense qu'elle est peut-être en étain.",
  "image": "perle",
  "monde": 2
 },
 {
  "id": "laitiere",
  "titre": "La Laitière",
  "artiste": "Johannes Vermeer",
  "date": "vers 1660",
  "lieu": "Rijksmuseum, Amsterdam",
  "anecdote": "En 2022, le Rijksmuseum a découvert un porte-cruches que Vermeer avait esquissé derrière la tête de la servante, puis recouvert de peinture.",
  "image": "laitiere",
  "monde": 2
 },
 {
  "id": "cavalier",
  "titre": "Le Cavalier riant",
  "artiste": "Frans Hals",
  "date": "1624",
  "lieu": "Wallace Collection, Londres",
  "anecdote": "Il ne rit pas : il sourit, et sa moustache relevée fait le reste. Le titre a été inventé par le public anglais.",
  "image": "cavalier",
  "monde": 2
 },
 {
  "id": "cygne",
  "titre": "Le Cygne menacé",
  "artiste": "Jan Asselyn",
  "date": "vers 1650",
  "lieu": "Rijksmuseum, Amsterdam",
  "anecdote": "C'est le tout premier achat du musée. On y voyait un homme d'État défendant la Hollande, bec en avant.",
  "image": "cygne",
  "monde": 2
 },
 {
  "id": "taureau",
  "titre": "Le Taureau",
  "artiste": "Paulus Potter",
  "date": "1647",
  "lieu": "Mauritshuis, La Haye",
  "anecdote": "Presque grandeur nature, mouches comprises. D'après des éleveurs, ce taureau mélange six animaux d'âges différents.",
  "image": "taureau",
  "monde": 2
 },
 {
  "id": "geographe",
  "titre": "Le Géographe",
  "artiste": "Johannes Vermeer",
  "date": "1668-1669",
  "lieu": "Musée Städel, Francfort",
  "anecdote": "Avec L'Astronome et L'Entremetteuse, c'est l'un des trois seuls tableaux que Vermeer a signés et datés.",
  "image": "geographe",
  "monde": 2
 },
 {
  "id": "liseuse",
  "titre": "La Liseuse à la fenêtre",
  "artiste": "Johannes Vermeer",
  "date": "vers 1657-1659",
  "lieu": "Gemäldegalerie Alte Meister, Dresde",
  "anecdote": "Le Cupidon du mur était caché sous une couche de peinture. Une restauration l'a libéré : c'est sûrement une lettre d'amour.",
  "image": "liseuse",
  "monde": 2
 },
 {
  "id": "anatomie",
  "titre": "La Leçon d'anatomie du docteur Tulp",
  "artiste": "Rembrandt",
  "date": "1632",
  "lieu": "Mauritshuis, La Haye",
  "anecdote": "Rembrandt avait 26 ans : c'était sa première grosse commande. Le « modèle » allongé est un voleur, Aris Kindt.",
  "image": "anatomie",
  "monde": 2
 },
 {
  "id": "ronde-de-nuit",
  "titre": "La Ronde de nuit",
  "artiste": "Rembrandt",
  "date": "1642",
  "lieu": "Rijksmuseum, Amsterdam",
  "anecdote": "Ce n'est pas une scène de nuit ! C'est un vernis assombri qui a donné cette impression, et son nom au tableau.",
  "image": "ronde-de-nuit",
  "monde": 2
 },
 {
  "id": "art-peinture",
  "titre": "L'Art de la peinture",
  "artiste": "Johannes Vermeer",
  "date": "vers 1666-1668",
  "lieu": "Kunsthistorisches Museum, Vienne",
  "anecdote": "Pendant la Seconde Guerre mondiale, il fut caché dans une mine de sel, où on l'a retrouvé en 1945.",
  "image": "art-peinture",
  "monde": 2
 },
 {
  "id": "ruelle",
  "titre": "La Ruelle",
  "artiste": "Johannes Vermeer",
  "date": "vers 1658",
  "lieu": "Rijksmuseum, Amsterdam",
  "anecdote": "En 2015, un registre de taxes a livré l'adresse : la Vlamingstraat, à Delft. Le passage s'appelait la « porte aux tripes ».",
  "image": "ruelle",
  "monde": 2
 },
 {
  "id": "vue-delft",
  "titre": "Vue de Delft",
  "artiste": "Johannes Vermeer",
  "date": "vers 1660-1661",
  "lieu": "Mauritshuis, La Haye",
  "anecdote": "Marcel Proust adorait ce tableau. Dans son roman, l'écrivain Bergotte meurt en l'admirant.",
  "image": "vue-delft",
  "monde": 2
 },
 {
  "id": "tempete",
  "titre": "Le Christ dans la tempête sur la mer de Galilée",
  "artiste": "Rembrandt",
  "date": "1633",
  "lieu": "Musée Isabella-Stewart-Gardner, Boston (volé)",
  "anecdote": "La seule marine connue de Rembrandt. Volée à Boston en 1990, elle est toujours introuvable. Ouvrez l'œil.",
  "image": "tempete",
  "monde": 2
 },
 {
  "id": "saint-nicolas",
  "titre": "La Fête de la Saint-Nicolas",
  "artiste": "Jan Steen",
  "date": "vers 1665-1668",
  "lieu": "Rijksmuseum, Amsterdam",
  "anecdote": "La petite a reçu une poupée. Son grand frère pleure : il n'a pas été sage, et sa chaussure est restée vide.",
  "image": "saint-nicolas",
  "monde": 2
 },
 {
  "id": "patineurs",
  "titre": "Paysage d'hiver avec patineurs",
  "artiste": "Hendrick Avercamp",
  "date": "vers 1608",
  "lieu": "Rijksmuseum, Amsterdam",
  "anecdote": "Cherchez le piège à oiseaux : Avercamp l'a emprunté à un tableau de Bruegel, qu'il admirait.",
  "image": "patineurs",
  "monde": 2
 },
 {
  "id": "grande-vague",
  "titre": "La Grande Vague de Kanagawa",
  "artiste": "Katsushika Hokusai",
  "date": "vers 1830-1832",
  "lieu": "Metropolitan Museum of Art, New York (exemplaire)",
  "anecdote": "Hokusai y utilise le bleu de Prusse, un pigment qui a révolutionné l'estampe japonaise. Regardez bien : trois barques se débattent sous la vague.",
  "image": "grande-vague",
  "monde": 3
 },
 {
  "id": "kajikazawa",
  "titre": "Le Pêcheur de Kajikazawa",
  "artiste": "Katsushika Hokusai",
  "date": "vers 1830-1832",
  "lieu": "Série des Trente-six vues du mont Fuji",
  "anecdote": "Les lignes du pêcheur et son rocher dessinent un triangle, qui répond à celui du mont Fuji.",
  "image": "kajikazawa",
  "monde": 3
 },
 {
  "id": "kirifuri",
  "titre": "La Cascade de Kirifuri",
  "artiste": "Katsushika Hokusai",
  "date": "vers 1833",
  "lieu": "Série des Cascades de différentes provinces",
  "anecdote": "Hokusai a dessiné huit cascades. C'était la première série d'estampes entièrement consacrée aux chutes d'eau.",
  "image": "kirifuri",
  "monde": 3
 },
 {
  "id": "averse",
  "titre": "Averse soudaine sur le pont Shin-Ōhashi",
  "artiste": "Utagawa Hiroshige",
  "date": "1857",
  "lieu": "Metropolitan Museum of Art, New York (exemplaire)",
  "anecdote": "Trente ans plus tard, Vincent van Gogh en a peint sa propre version à l'huile : Pont sous la pluie, d'après Hiroshige.",
  "image": "averse",
  "monde": 3
 },
 {
  "id": "yoro",
  "titre": "La Cascade de Yōrō",
  "artiste": "Katsushika Hokusai",
  "date": "vers 1833",
  "lieu": "Série des Cascades de différentes provinces",
  "anecdote": "Elle existe toujours : le Japon la compte aujourd'hui parmi ses 100 plus belles cascades.",
  "image": "yoro",
  "monde": 3
 },
 {
  "id": "trois-beautes",
  "titre": "Trois beautés de notre temps",
  "artiste": "Kitagawa Utamaro",
  "date": "vers 1793",
  "lieu": "Museum of Fine Arts, Boston (exemplaire)",
  "anecdote": "Trois vraies célébrités de l'époque : une geisha et deux serveuses de maisons de thé. Chacune porte le blason de sa famille.",
  "image": "trois-beautes",
  "monde": 3
 },
 {
  "id": "ejiri",
  "titre": "Ejiri dans la province de Suruga",
  "artiste": "Katsushika Hokusai",
  "date": "vers 1830-1832",
  "lieu": "Série des Trente-six vues du mont Fuji",
  "anecdote": "En 1993, le photographe Jeff Wall a recréé ce coup de vent avec de vrais acteurs. Il lui a fallu cinq mois.",
  "image": "ejiri",
  "monde": 3
 },
 {
  "id": "renards",
  "titre": "Feux de renards à Ōji",
  "artiste": "Utagawa Hiroshige",
  "date": "1857",
  "lieu": "Série des Cent vues célèbres d'Edo",
  "anecdote": "Selon la légende, les renards se réunissent sous ce grand arbre et leurs feux follets éclairent la nuit.",
  "image": "renards",
  "monde": 3
 },
 {
  "id": "kambara",
  "titre": "Neige du soir à Kambara",
  "artiste": "Utagawa Hiroshige",
  "date": "1833-1834",
  "lieu": "Metropolitan Museum of Art, New York (exemplaire)",
  "anecdote": "Il neige à gros flocons… dans une région au climat très doux, où la neige est rarissime.",
  "image": "kambara",
  "monde": 3
 },
 {
  "id": "shono",
  "titre": "Averse à Shōno",
  "artiste": "Utagawa Hiroshige",
  "date": "1833-1834",
  "lieu": "Cleveland Museum of Art (exemplaire)",
  "anecdote": "Un orage d'été surprend les voyageurs. À droite, un parapluie ; à gauche, une chaise à porteurs qui grimpe tant bien que mal.",
  "image": "shono",
  "monde": 3
 },
 {
  "id": "pruniers",
  "titre": "Le Jardin des pruniers à Kameido",
  "artiste": "Utagawa Hiroshige",
  "date": "1857",
  "lieu": "Série des Cent vues célèbres d'Edo",
  "anecdote": "Van Gogh l'aimait tant qu'il en a peint une copie à l'huile en 1887.",
  "image": "pruniers",
  "monde": 3
 },
 {
  "id": "oniwakamaru",
  "titre": "Oniwakamaru et la carpe géante",
  "artiste": "Tsukioka Yoshitoshi",
  "date": "vers 1872",
  "lieu": "Los Angeles County Museum of Art (exemplaire)",
  "anecdote": "Yoshitoshi, élève de Kuniyoshi, est considéré comme le dernier grand maître de l'estampe japonaise.",
  "image": "oniwakamaru",
  "monde": 3
 },
 {
  "id": "squelette",
  "titre": "Takiyasha la sorcière et le fantôme du squelette",
  "artiste": "Utagawa Kuniyoshi",
  "date": "vers 1844",
  "lieu": "Victoria and Albert Museum, Londres (exemplaire)",
  "anecdote": "La princesse Takiyasha lit une formule magique sur un rouleau. Résultat : un squelette géant s'invite dans la pièce.",
  "image": "squelette",
  "monde": 3
 },
 {
  "id": "nihonbashi",
  "titre": "Le Pont de Nihonbashi à Edo",
  "artiste": "Katsushika Hokusai",
  "date": "vers 1830-1832",
  "lieu": "Série des Trente-six vues du mont Fuji",
  "anecdote": "C'est le kilomètre zéro du Japon : aujourd'hui encore, les distances jusqu'à Tokyo se mesurent depuis ce pont.",
  "image": "nihonbashi",
  "monde": 3
 },
 {
  "id": "chats-tokaido",
  "titre": "Les Cinquante-trois stations du Tōkaidō en chats",
  "artiste": "Utagawa Kuniyoshi",
  "date": "vers 1850",
  "lieu": "Estampe en trois feuilles",
  "anecdote": "Kuniyoshi adorait les chats. Il les mettait partout, même à la place des acteurs de théâtre.",
  "image": "chats-tokaido",
  "monde": 3
 },
 {
  "id": "promenade",
  "titre": "La Promenade, la femme à l'ombrelle",
  "artiste": "Claude Monet",
  "date": "1875",
  "lieu": "National Gallery of Art, Washington",
  "anecdote": "Camille, la femme de Monet, et leur fils Jean, saisis en plein vent. Sans doute peint en quelques heures à peine.",
  "image": "promenade",
  "monde": 4
 },
 {
  "id": "berceau",
  "titre": "Le Berceau",
  "artiste": "Berthe Morisot",
  "date": "1872",
  "lieu": "Musée d'Orsay, Paris",
  "anecdote": "La maman est Edma, la sœur de Berthe Morisot. Elle veille sur sa fille Blanche.",
  "image": "berceau",
  "monde": 4
 },
 {
  "id": "fauteuil-bleu",
  "titre": "Petite Fille dans un fauteuil bleu",
  "artiste": "Mary Cassatt",
  "date": "1878",
  "lieu": "National Gallery of Art, Washington",
  "anecdote": "Edgar Degas a retouché lui-même une partie du tableau. Il avait aussi offert à Mary Cassatt son petit chien.",
  "image": "fauteuil-bleu",
  "monde": 4
 },
 {
  "id": "raboteurs",
  "titre": "Raboteurs de parquet",
  "artiste": "Gustave Caillebotte",
  "date": "1875",
  "lieu": "Musée d'Orsay, Paris",
  "anecdote": "Refusé au Salon de 1875 : des ouvriers torse nu, le jury a trouvé cela « vulgaire ».",
  "image": "raboteurs",
  "monde": 4
 },
 {
  "id": "promenade-barque",
  "titre": "La Partie de bateau",
  "artiste": "Mary Cassatt",
  "date": "1893-1894",
  "lieu": "National Gallery of Art, Washington",
  "anecdote": "Peint pendant un hiver à Antibes. Cassatt trouvait le paysage si beau que cela en devenait lassant.",
  "image": "promenade-barque",
  "monde": 4
 },
 {
  "id": "classe-ballet",
  "titre": "La Classe de danse",
  "artiste": "Edgar Degas",
  "date": "1874",
  "lieu": "Metropolitan Museum of Art, New York",
  "anecdote": "Cette leçon n'a jamais eu lieu : Degas l'a imaginée dans l'ancien Opéra de Paris, qui avait brûlé l'année d'avant.",
  "image": "classe-ballet",
  "monde": 4
 },
 {
  "id": "rue-de-paris",
  "titre": "Rue de Paris, temps de pluie",
  "artiste": "Gustave Caillebotte",
  "date": "1877",
  "lieu": "Art Institute of Chicago",
  "anecdote": "La scène se passe à l'actuelle place de Dublin, dans le 8e arrondissement, tout près de l'appartement du peintre.",
  "image": "rue-de-paris",
  "monde": 4
 },
 {
  "id": "coquelicots",
  "titre": "Les Coquelicots",
  "artiste": "Claude Monet",
  "date": "1873",
  "lieu": "Musée d'Orsay, Paris",
  "anecdote": "La dame à l'ombrelle et l'enfant sont sans doute Camille, la femme de Monet, et leur fils Jean, six ans.",
  "image": "coquelicots",
  "monde": 4
 },
 {
  "id": "chemin-fer",
  "titre": "Le Chemin de fer",
  "artiste": "Édouard Manet",
  "date": "1873",
  "lieu": "National Gallery of Art, Washington",
  "anecdote": "Près de la gare Saint-Lazare. La dame est Victorine Meurent, peintre elle aussi, et le modèle préféré de Manet.",
  "image": "chemin-fer",
  "monde": 4
 },
 {
  "id": "terrasse-adresse",
  "titre": "Terrasse à Sainte-Adresse",
  "artiste": "Claude Monet",
  "date": "1867",
  "lieu": "Metropolitan Museum of Art, New York",
  "anecdote": "Monet l'appelait « le tableau chinois où il y a des drapeaux ». L'homme assis est sans doute son père.",
  "image": "terrasse-adresse",
  "monde": 4
 },
 {
  "id": "parapluies",
  "titre": "Les Parapluies",
  "artiste": "Auguste Renoir",
  "date": "vers 1881-1886",
  "lieu": "National Gallery, Londres",
  "anecdote": "Peint en deux fois, à quelques années d'écart. À droite, les robes suivent la mode de 1881 ; à gauche, Renoir a tout repris vers 1885.",
  "image": "parapluies",
  "monde": 4
 },
 {
  "id": "balancoire",
  "titre": "La Balançoire",
  "artiste": "Auguste Renoir",
  "date": "1876",
  "lieu": "Musée d'Orsay, Paris",
  "anecdote": "L'un des deux hommes est Edmond, le frère de Renoir. L'autre est un ami peintre, Norbert Goeneutte.",
  "image": "balancoire",
  "monde": 4
 },
 {
  "id": "folies-bergere",
  "titre": "Un bar aux Folies Bergère",
  "artiste": "Édouard Manet",
  "date": "1882",
  "lieu": "Courtauld Gallery, Londres",
  "anecdote": "La serveuse, Suzon, travaillait vraiment là. En haut à gauche, deux pieds verts : ceux d'une trapéziste.",
  "image": "folies-bergere",
  "monde": 4
 },
 {
  "id": "canotiers",
  "titre": "Le Déjeuner des canotiers",
  "artiste": "Auguste Renoir",
  "date": "1880-1881",
  "lieu": "The Phillips Collection, Washington",
  "anecdote": "La jeune femme au petit chien, à gauche, est Aline Charigot, la future épouse de Renoir.",
  "image": "canotiers",
  "monde": 4
 },
 {
  "id": "moulin-galette",
  "titre": "Bal du moulin de la Galette",
  "artiste": "Auguste Renoir",
  "date": "1876",
  "lieu": "Musée d'Orsay, Paris",
  "anecdote": "Une version plus petite s'est vendue 78 millions de dollars en 1990. C'est un peu cher la danse.",
  "image": "moulin-galette",
  "monde": 4
 },
 {
  "id": "cri",
  "titre": "Le Cri",
  "artiste": "Edvard Munch",
  "date": "1893",
  "lieu": "Musée national, Oslo",
  "anecdote": "Volé en 1994, le jour de l'ouverture des Jeux de Lillehammer. Les voleurs avaient laissé un mot : « Merci pour la mauvaise sécurité ».",
  "image": "cri",
  "monde": 5
 },
 {
  "id": "nuit-etoilee",
  "titre": "La Nuit étoilée",
  "artiste": "Vincent van Gogh",
  "date": "1889",
  "lieu": "Museum of Modern Art, New York",
  "anecdote": "Van Gogh s'inspire de la vue depuis sa fenêtre, à l'asile de Saint-Rémy-de-Provence. Le village, lui, est imaginaire.",
  "image": "nuit-etoilee",
  "monde": 5
 },
 {
  "id": "tournesols",
  "titre": "Les Tournesols",
  "artiste": "Vincent van Gogh",
  "date": "1888",
  "lieu": "Neue Pinakothek, Munich",
  "anecdote": "Van Gogh voulait des tournesols pour décorer la chambre de son ami Gauguin, attendu à Arles.",
  "image": "tournesols",
  "monde": 5
 },
 {
  "id": "chambre-arles",
  "titre": "La Chambre à Arles",
  "artiste": "Vincent van Gogh",
  "date": "1888",
  "lieu": "Van Gogh Museum, Amsterdam",
  "anecdote": "Cette première version fut abîmée par une crue du Rhône pendant que Van Gogh était à l'hôpital d'Arles.",
  "image": "chambre-arles",
  "monde": 5
 },
 {
  "id": "terrasse-cafe",
  "titre": "Terrasse du café le soir",
  "artiste": "Vincent van Gogh",
  "date": "1888",
  "lieu": "Musée Kröller-Müller, Otterlo",
  "anecdote": "À cette époque, Van Gogh sortait la nuit pour peindre les étoiles, sur place, dans les rues d'Arles.",
  "image": "terrasse-cafe",
  "monde": 5
 },
 {
  "id": "eglise-auvers",
  "titre": "L'Église d'Auvers-sur-Oise",
  "artiste": "Vincent van Gogh",
  "date": "juin 1890",
  "lieu": "Musée d'Orsay, Paris",
  "anecdote": "Van Gogh a décrit ce tableau à sa sœur Wilhelmina, dans une lettre du 5 juin 1890.",
  "image": "eglise-auvers",
  "monde": 5
 },
 {
  "id": "joueurs-cartes",
  "titre": "Les Joueurs de cartes",
  "artiste": "Paul Cézanne",
  "date": "vers 1892-1896",
  "lieu": "Courtauld Gallery, Londres",
  "anecdote": "Les joueurs étaient des ouvriers agricoles du coin. Une autre version s'est vendue au moins 250 millions de dollars en 2011.",
  "image": "joueurs-cartes",
  "monde": 5
 },
 {
  "id": "vision-sermon",
  "titre": "La Vision après le sermon",
  "artiste": "Paul Gauguin",
  "date": "1888",
  "lieu": "Galerie nationale d'Écosse, Édimbourg",
  "anecdote": "Ces Bretonnes sortent de la messe et voient en vrai l'histoire du sermon : Jacob qui lutte avec un ange.",
  "image": "vision-sermon",
  "monde": 5
 },
 {
  "id": "surpris",
  "titre": "Surpris !",
  "artiste": "Henri Rousseau",
  "date": "1891",
  "lieu": "National Gallery, Londres",
  "anecdote": "On racontait qu'il avait connu la jungle au Mexique. En fait, il n'a jamais quitté la France : le Jardin des plantes de Paris lui aurait suffi.",
  "image": "surpris",
  "monde": 5
 },
 {
  "id": "ble-cypres",
  "titre": "Champ de blé avec cyprès",
  "artiste": "Vincent van Gogh",
  "date": "1889",
  "lieu": "Metropolitan Museum of Art, New York",
  "anecdote": "Van Gogh le jugeait parmi ses meilleurs tableaux de l'été. Il comparait ce ciel bleu à un tissu écossais.",
  "image": "ble-cypres",
  "monde": 5
 },
 {
  "id": "baiser",
  "titre": "Le Baiser",
  "artiste": "Gustav Klimt",
  "date": "1907-1908",
  "lieu": "Belvédère, Vienne",
  "anecdote": "De la vraie feuille d'or ! L'État autrichien l'a acheté avant même que Klimt ne l'ait terminé.",
  "image": "baiser",
  "monde": 5
 },
 {
  "id": "cirque",
  "titre": "Le Cirque",
  "artiste": "Georges Seurat",
  "date": "1891",
  "lieu": "Musée d'Orsay, Paris",
  "anecdote": "C'est son dernier tableau, resté inachevé. Par endroits, on voit encore le quadrillage bleu de Seurat.",
  "image": "cirque",
  "monde": 5
 },
 {
  "id": "iris",
  "titre": "Les Iris",
  "artiste": "Vincent van Gogh",
  "date": "1889",
  "lieu": "J. Paul Getty Museum, Los Angeles",
  "anecdote": "Peints dans le jardin de l'asile de Saint-Rémy, moins d'un mois après l'arrivée de Van Gogh.",
  "image": "iris",
  "monde": 5
 },
 {
  "id": "moulin-rouge",
  "titre": "Au Moulin-Rouge",
  "artiste": "Henri de Toulouse-Lautrec",
  "date": "1892-1895",
  "lieu": "Art Institute of Chicago",
  "anecdote": "Le peintre s'est glissé au fond de la salle : c'est le petit homme au chapeau, de profil.",
  "image": "moulin-rouge",
  "monde": 5
 },
 {
  "id": "grande-jatte",
  "titre": "Un dimanche après-midi à l'île de la Grande Jatte",
  "artiste": "Georges Seurat",
  "date": "1884-1886",
  "lieu": "Art Institute of Chicago",
  "anecdote": "Regardez à droite : la dame à l'ombrelle promène un singe en laisse.",
  "image": "grande-jatte",
  "monde": 5
 },
 {
  "id": "penseur",
  "titre": "Le Penseur",
  "artiste": "Auguste Rodin",
  "date": "1904",
  "lieu": "Musée Rodin, Paris",
  "anecdote": "Au départ, il s'appelait Le Poète : c'était Dante, assis au sommet de La Porte de l'Enfer.",
  "image": "penseur",
  "monde": 6
 },
 {
  "id": "milo",
  "titre": "La Vénus de Milo",
  "artiste": "Alexandros d'Antioche (attribution)",
  "date": "IIe siècle av. J.-C.",
  "lieu": "Musée du Louvre, Paris",
  "anecdote": "Trouvée en 1820 sur l'île de Milos, avec une main qui tenait une pomme. Ses bras, eux, manquent toujours.",
  "image": "milo",
  "monde": 6
 },
 {
  "id": "samothrace",
  "titre": "La Victoire de Samothrace",
  "artiste": "Sculpteur grec inconnu",
  "date": "vers 190 av. J.-C.",
  "lieu": "Musée du Louvre, Paris",
  "anecdote": "Elle se dresse sur une proue de navire. Depuis 1884, elle accueille les visiteurs en haut du grand escalier.",
  "image": "samothrace",
  "monde": 6
 },
 {
  "id": "discobole",
  "titre": "Le Discobole",
  "artiste": "D'après Myron",
  "date": "IIe siècle, d'après un bronze grec",
  "lieu": "British Museum, Londres",
  "anecdote": "Le bronze grec a disparu. On ne connaît ce champion que par ses copies romaines en marbre.",
  "image": "discobole",
  "monde": 6
 },
 {
  "id": "lion-lucerne",
  "titre": "Le Lion de Lucerne",
  "artiste": "Bertel Thorvaldsen",
  "date": "1820-1821",
  "lieu": "Lucerne, Suisse",
  "anecdote": "Mark Twain l'a appelé « le morceau de pierre le plus triste et le plus émouvant du monde ».",
  "image": "lion-lucerne",
  "monde": 6
 },
 {
  "id": "pieta",
  "titre": "La Pietà",
  "artiste": "Michel-Ange",
  "date": "1498-1499",
  "lieu": "Basilique Saint-Pierre, Vatican",
  "anecdote": "C'est la seule œuvre que Michel-Ange ait signée : son nom barre l'écharpe de la Vierge.",
  "image": "pieta",
  "monde": 6
 },
 {
  "id": "laocoon",
  "titre": "Laocoon et ses fils",
  "artiste": "Agésandre, Polydore et Athénodore",
  "date": "Antiquité",
  "lieu": "Musées du Vatican",
  "anecdote": "Retrouvé en 1506… sans son bras droit. Un archéologue l'a déniché en 1905, dans la cour d'un tailleur de pierre.",
  "image": "laocoon",
  "monde": 6
 },
 {
  "id": "persee",
  "titre": "Persée tenant la tête de Méduse",
  "artiste": "Benvenuto Cellini",
  "date": "1545-1554",
  "lieu": "Loggia des Lanzi, Florence",
  "anecdote": "Faites le tour : Cellini a caché son propre visage à l'arrière du casque de Persée.",
  "image": "persee",
  "monde": 6
 },
 {
  "id": "danse",
  "titre": "La Danse",
  "artiste": "Jean-Baptiste Carpeaux",
  "date": "1869",
  "lieu": "Opéra Garnier et musée d'Orsay, Paris",
  "anecdote": "Un scandale ! En 1869, un vandale resté anonyme lui a jeté une bouteille d'encre noire.",
  "image": "danse",
  "monde": 6
 },
 {
  "id": "daphne",
  "titre": "Apollon et Daphné",
  "artiste": "Le Bernin",
  "date": "1625",
  "lieu": "Galerie Borghèse, Rome",
  "anecdote": "Pour échapper à Apollon, Daphné se change en laurier. Le marbre devient écorce et feuilles sous nos yeux.",
  "image": "daphne",
  "monde": 6
 },
 {
  "id": "moise",
  "titre": "Moïse",
  "artiste": "Michel-Ange",
  "date": "vers 1513-1515",
  "lieu": "Basilique Saint-Pierre-aux-Liens, Rome",
  "anecdote": "Pourquoi des cornes ? À cause de la traduction latine de la Bible utilisée à l'époque.",
  "image": "moise",
  "monde": 6
 },
 {
  "id": "therese",
  "titre": "L'Extase de sainte Thérèse",
  "artiste": "Le Bernin",
  "date": "1647-1652",
  "lieu": "Église Santa Maria della Vittoria, Rome",
  "anecdote": "Sur les côtés de la chapelle, la famille du commanditaire assiste à la scène depuis des loges, comme au théâtre.",
  "image": "therese",
  "monde": 6
 },
 {
  "id": "quatre-fleuves",
  "titre": "La Fontaine des Quatre-Fleuves",
  "artiste": "Le Bernin",
  "date": "1648-1651",
  "lieu": "Place Navone, Rome",
  "anecdote": "Ici, le Danube. Son voisin le Nil a la tête voilée : à l'époque, personne ne savait où il prenait sa source.",
  "image": "quatre-fleuves",
  "monde": 6
 },
 {
  "id": "proserpine",
  "titre": "L'Enlèvement de Proserpine",
  "artiste": "Le Bernin",
  "date": "1621-1622",
  "lieu": "Galerie Borghèse, Rome",
  "anecdote": "Le Bernin avait 23 ans quand il l'a terminé. Regardez la joue de Proserpine : il y a sculpté des larmes.",
  "image": "proserpine",
  "monde": 6
 },
 {
  "id": "marseillaise",
  "titre": "La Marseillaise",
  "artiste": "François Rude",
  "date": "1833-1836",
  "lieu": "Arc de triomphe, Paris",
  "anecdote": "En 1916, le jour où commençait la bataille de Verdun, l'épée de la figure ailée se serait brisée.",
  "image": "marseillaise",
  "monde": 6
 },
 {
  "id": "gizeh",
  "titre": "Les pyramides de Gizeh",
  "artiste": "Bâtisseurs égyptiens",
  "date": "vers 2600-2500 av. J.-C.",
  "lieu": "Gizeh, Égypte",
  "anecdote": "Celle de Khéphren paraît la plus haute, mais elle triche : elle est bâtie sur un rocher plus élevé de 10 mètres.",
  "image": "gizeh",
  "monde": 7
 },
 {
  "id": "bigben",
  "titre": "Big Ben",
  "artiste": "Augustus Pugin et Charles Barry",
  "date": "1843-1859",
  "lieu": "Londres",
  "anecdote": "Pour régler l'horloge, on pose de vieux pennies sur le balancier : une pièce change l'heure de 0,4 seconde par jour.",
  "image": "bigben",
  "monde": 7
 },
 {
  "id": "stonehenge",
  "titre": "Stonehenge",
  "artiste": "Bâtisseurs du Néolithique",
  "date": "vers 2500 av. J.-C.",
  "lieu": "Wiltshire, Angleterre",
  "anecdote": "Tout le monument est aligné sur le lever du soleil au solstice d'été.",
  "image": "stonehenge",
  "monde": 7
 },
 {
  "id": "moai",
  "titre": "Les moaï de l'île de Pâques",
  "artiste": "Sculpteurs rapanui",
  "date": "XIIIe-XVIe siècle",
  "lieu": "Île de Pâques, Chili",
  "anecdote": "Ils ont un corps entier, souvent enterré. Et autrefois, certains avaient des yeux de corail.",
  "image": "moai",
  "monde": 7
 },
 {
  "id": "chichen",
  "titre": "La pyramide de Chichén Itzá",
  "artiste": "Bâtisseurs mayas",
  "date": "VIIIe-XIIe siècle",
  "lieu": "Yucatán, Mexique",
  "anecdote": "Aux équinoxes, l'ombre dessine un serpent qui descend l'escalier. Et ses marches seraient au nombre de 365.",
  "image": "chichen",
  "monde": 7
 },
 {
  "id": "himeji",
  "titre": "Le château de Himeji",
  "artiste": "Bâtisseurs japonais",
  "date": "1333-1609",
  "lieu": "Himeji, Japon",
  "anecdote": "On le surnomme « le héron blanc ». En 1945, la ville a brûlé sous les bombes, mais pas lui.",
  "image": "himeji",
  "monde": 7
 },
 {
  "id": "parthenon",
  "titre": "Le Parthénon",
  "artiste": "Ictinos et Callicratès",
  "date": "447-432 av. J.-C.",
  "lieu": "Athènes",
  "anecdote": "C'était un temple d'Athéna, mais aussi un coffre-fort : on y gardait le trésor de la cité.",
  "image": "parthenon",
  "monde": 7
 },
 {
  "id": "petra",
  "titre": "Le Khazneh de Pétra",
  "artiste": "Architectes nabatéens",
  "date": "Ier siècle",
  "lieu": "Pétra, Jordanie",
  "anecdote": "L'urne du sommet porte des impacts de balles : on la croyait pleine d'or. Elle est en pierre massive.",
  "image": "petra",
  "monde": 7
 },
 {
  "id": "colisee",
  "titre": "Le Colisée",
  "artiste": "Bâtisseurs romains",
  "date": "vers 70-80",
  "lieu": "Rome",
  "anecdote": "Les jours de soleil, des marins de la flotte romaine déployaient un immense auvent au-dessus du public.",
  "image": "colisee",
  "monde": 7
 },
 {
  "id": "notre-dame",
  "titre": "Notre-Dame de Paris",
  "artiste": "Bâtisseurs du Moyen Âge",
  "date": "1163-1345",
  "lieu": "Paris",
  "anecdote": "En 1831, le roman de Victor Hugo a relancé l'intérêt pour la cathédrale, qui fut ensuite restaurée.",
  "image": "notre-dame",
  "monde": 7
 },
 {
  "id": "machu",
  "titre": "Le Machu Picchu",
  "artiste": "Bâtisseurs incas",
  "date": "XVe siècle",
  "lieu": "Pérou",
  "anecdote": "Les habitants du coin le connaissaient déjà quand l'explorateur Hiram Bingham l'a rendu célèbre en 1911.",
  "image": "machu",
  "monde": 7
 },
 {
  "id": "muraille",
  "titre": "La Grande Muraille",
  "artiste": "Bâtisseurs chinois",
  "date": "surtout XIVe-XVIIe siècle",
  "lieu": "Chine",
  "anecdote": "Le secret de son mortier : de la soupe de riz gluant. Et non, on ne la voit pas depuis la Lune.",
  "image": "muraille",
  "monde": 7
 },
 {
  "id": "guell",
  "titre": "Le parc Güell",
  "artiste": "Antoni Gaudí",
  "date": "1900-1914",
  "lieu": "Barcelone",
  "anecdote": "Deux drôles de pavillons gardent l'entrée. Plus loin, une salamandre en mosaïque attend les visiteurs.",
  "image": "guell",
  "monde": 7
 },
 {
  "id": "angkor",
  "titre": "Angkor Vat",
  "artiste": "Bâtisseurs khmers",
  "date": "XIIe siècle",
  "lieu": "Siem Reap, Cambodge",
  "anecdote": "C'est le plus grand ensemble religieux du monde. Il figure sur le drapeau du Cambodge.",
  "image": "angkor",
  "monde": 7
 },
 {
  "id": "batllo",
  "titre": "La Casa Batlló",
  "artiste": "Antoni Gaudí",
  "date": "1904-1906",
  "lieu": "Barcelone",
  "anecdote": "Les habitants la surnomment « la maison des os ». Son toit rappelle le dos d'un dragon.",
  "image": "batllo",
  "monde": 7
 },
 {
  "id": "agamemnon",
  "titre": "Le Masque d'Agamemnon",
  "artiste": "Orfèvres mycéniens",
  "date": "vers 1550 av. J.-C.",
  "lieu": "Musée archéologique, Athènes",
  "anecdote": "Erreur sur la personne : ce masque a 300 à 400 ans de plus que le roi Agamemnon.",
  "image": "agamemnon",
  "monde": 8
 },
 {
  "id": "william",
  "titre": "William, l'hippopotame bleu",
  "artiste": "Artisans égyptiens",
  "date": "vers 1961-1878 av. J.-C.",
  "lieu": "Metropolitan Museum of Art, New York",
  "anecdote": "C'est la mascotte du musée. Les lotus dessinés sur son dos rappellent les marais où il vivait.",
  "image": "william",
  "monde": 8
 },
 {
  "id": "nefertiti",
  "titre": "Le Buste de Néfertiti",
  "artiste": "Thoutmôsis (attribution)",
  "date": "vers 1345 av. J.-C.",
  "lieu": "Neues Museum, Berlin",
  "anecdote": "Son visage est parfaitement symétrique, mais il lui manque l'incrustation de l'œil gauche.",
  "image": "nefertiti",
  "monde": 8
 },
 {
  "id": "scribe",
  "titre": "Le Scribe accroupi",
  "artiste": "Sculpteurs égyptiens",
  "date": "vers 2620-2325 av. J.-C.",
  "lieu": "Musée du Louvre, Paris",
  "anecdote": "Ses yeux en cristal de roche brillent depuis plus de 4 000 ans. On ne sait pas vraiment qui il était.",
  "image": "scribe",
  "monde": 8
 },
 {
  "id": "toutankhamon",
  "titre": "Le Masque de Toutânkhamon",
  "artiste": "Orfèvres égyptiens",
  "date": "vers 1323 av. J.-C.",
  "lieu": "Le Caire, Égypte",
  "anecdote": "Plus de 10 kilos. Sa barbe est tombée, et des employés du musée l'avaient recollée à la va-vite.",
  "image": "toutankhamon",
  "monde": 8
 },
 {
  "id": "nebra",
  "titre": "Le Disque de Nebra",
  "artiste": "Artisans de l'âge du bronze",
  "date": "vers 1800-1600 av. J.-C.",
  "lieu": "Musée de la préhistoire, Halle",
  "anecdote": "La plus ancienne image précise du ciel. Elle a été déterrée en 1999 par deux chasseurs de trésors.",
  "image": "nebra",
  "monde": 8
 },
 {
  "id": "phaistos",
  "titre": "Le Disque de Phaistos",
  "artiste": "Artisans minoens",
  "date": "IIe millénaire av. J.-C.",
  "lieu": "Musée archéologique, Héraklion",
  "anecdote": "45 signes différents, imprimés au tampon dans l'argile. Personne n'a encore réussi à les lire.",
  "image": "phaistos",
  "monde": 8
 },
 {
  "id": "hammurabi",
  "titre": "Le Code de Hammurabi",
  "artiste": "Sculpteurs babyloniens",
  "date": "vers 1750 av. J.-C.",
  "lieu": "Musée du Louvre, Paris",
  "anecdote": "En haut, le roi reçoit le pouvoir du dieu du Soleil. En dessous, plus de 4 000 lignes d'écriture.",
  "image": "hammurabi",
  "monde": 8
 },
 {
  "id": "olmeque",
  "titre": "Tête colossale olmèque",
  "artiste": "Sculpteurs olmèques",
  "date": "vers 1200-900 av. J.-C.",
  "lieu": "Musée national d'anthropologie, Mexico",
  "anecdote": "Ce serait le portrait d'un chef. Certains blocs ont voyagé sur plus de 150 kilomètres.",
  "image": "olmeque",
  "monde": 8
 },
 {
  "id": "fayoum",
  "titre": "Portrait du Fayoum",
  "artiste": "Peintre de l'Égypte romaine",
  "date": "Ier-IIIe siècle",
  "lieu": "Musée archéologique national, Athènes",
  "anecdote": "Peint à la cire sur du bois, ce portrait était posé sur la momie. On en connaît environ 900.",
  "image": "fayoum",
  "monde": 8
 },
 {
  "id": "knossos",
  "titre": "La Fresque du saut de taureau",
  "artiste": "Peintres minoens",
  "date": "vers 1450-1400 av. J.-C.",
  "lieu": "Musée archéologique, Héraklion",
  "anecdote": "Un acrobate fait des pirouettes sur le dos d'un taureau en pleine course. À ne pas essayer chez vous.",
  "image": "knossos",
  "monde": 8
 },
 {
  "id": "alexandre",
  "titre": "La Mosaïque d'Alexandre",
  "artiste": "Mosaïstes romains",
  "date": "vers 100 av. J.-C.",
  "lieu": "Musée archéologique, Naples",
  "anecdote": "Plus d'un million de petits cubes de pierre, trouvés en 1831 sur le sol d'une maison de Pompéi.",
  "image": "alexandre",
  "monde": 8
 },
 {
  "id": "gundestrup",
  "titre": "Le Chaudron de Gundestrup",
  "artiste": "Orfèvres de l'âge du fer",
  "date": "vers 150-1 av. J.-C.",
  "lieu": "Musée national, Copenhague",
  "anecdote": "On l'a trouvé en morceaux, bien empilés, dans une tourbière. Et parmi ses décors, il y a des éléphants !",
  "image": "gundestrup",
  "monde": 8
 },
 {
  "id": "terre-cuite",
  "titre": "L'Armée de terre cuite",
  "artiste": "Artisans de l'empereur Qin",
  "date": "IIIe siècle av. J.-C.",
  "lieu": "Xi'an, Chine",
  "anecdote": "Des paysans l'ont découverte en 1974, en creusant un puits. Il y aurait plus de 8 000 soldats.",
  "image": "terre-cuite",
  "monde": 8
 },
 {
  "id": "ani",
  "titre": "Le Papyrus d'Ani",
  "artiste": "Scribes égyptiens",
  "date": "vers 1250 av. J.-C.",
  "lieu": "British Museum, Londres",
  "anecdote": "Acheté puis confisqué, il fut récupéré par un tunnel creusé sous la maison, pendant que les gardes dînaient.",
  "image": "ani",
  "monde": 8
 }
];
if (typeof module !== "undefined") module.exports = { REGLAGES, PHRASES, MONDES, OEUVRES };
