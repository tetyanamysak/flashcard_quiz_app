import type { Deck } from './types';

export const decks: Deck[] = [
    {
        id: 'sculpture',
        title: 'Sculpture',
        cards: [

            {
                id: 1,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/laocoön-and-his-sons.webp',
                answer: 'Agesander, Athenodoros, and Polydorus ',
                details: '40-30 BC. White marble.',
                description: `Laocoön and His Sons is an ancient Hellenistic marble sculpture of the Trojan priest Laocoön and his two sons struggling in agony as giant sea serpents coil around them. Attributed by Pliny the Elder to the Rhodian sculptors Agesander, Athenodoros, and Polydorus, it was likely carved around 40–30 BC and was rediscovered in Rome in 1506; it now stands in the Vatican Museums.`,

            },

            {
                id: 2,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/l-air.webp',
                answer: 'Aristide Maillol',
                details: `L'Air, 1938. Bronze.`,
                description: `L'Air (Air) is Aristide Maillol's monumental lead sculpture of a reclining female nude balanced delicately on one hip with her limbs outstretched as if floating in space. Commissioned by the city of Toulouse in 1938 to honor fallen airmail pilots, it was cast posthumously in 1962 from Maillol's plaster model; major casts are held in collections including the J. Paul Getty Museum in Los Angeles and the Jardin des Tuileries in Paris.`,
            },

            {
                id: 3,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/the-angel-of-the-north.webp',
                answer: 'Antony Gormley',
                details: 'The Angel of the North, 1998.  COR-TEN weathering steel.',
                description: `The Angel of the North is Antony Gormley's monumental COR- TEN weathering steel sculpture of a winged human figure modeled on a cast of the artist's own body. Commissioned in 1994 and completed in 1998, it stands 66 feet tall with a 177-foot wingspan on a former colliery overlooking Gateshead in northeastern England`,
            },

            {
                id: 4,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/spiral-jetty.webp',
                answer: 'Robert Smithson',
                details: 'Spiral Jetty, 1970. Black basalt rocks, mud, and salt crystals',
                description: `Spiral Jetty is Robert Smithson's monumental earthwork made of black basalt rocks, mud, and salt crystals coiled counterclockwise into a 1, 500-foot - long spiral.Built in 1970 using materials extracted directly from the surrounding landscape, it sits on the northeastern shore of Utah's Great Salt Lake at Rozel Point.`,
            },
            {
                id: 5,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/spider.webp',
                answer: 'Louise Bourgeois',
                details: 'Spider, 1996. Bronze.',
                description: `Spider is Louise Bourgeois's monumental bronze sculpture of a towering arachnid poised on eight slender, spindly legs. Conceived in 1996 as a tribute to her mother, a tapestry restorer, it was cast in an edition of six; prominent bronze casts are held by institutions including the National Gallery of Art in Washington, D.C., and Tate Modern in London.`,
            },

            {
                id: 6,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/the-terracotta-army.webp',
                answer: 'Qin Artisans',
                details: 'The Terracotta Army, 210-209 BC. Clay.',
                description: `The Terracotta Army is a vast collection of over 8,000 life-size terracotta clay sculptures depicting the armies, horses, and chariots of Qin Shi Huang, the first Emperor of China. Created around 210–209 BC to protect the emperor in the afterlife, the figures were buried in three massive subterranean pits and remained hidden until their rediscovery in 1974 near Xi'an, China.0`,
            },

            {
                id: 7,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/gian-lorenzo-bernini.webp',
                answer: 'Gian Lorenzo Bernini',
                details: 'Ecstasy of Saint Teresa, 1647-52. White Carrara marble.',
                description: `Ecstasy of Saint Teresa is Gian Lorenzo Bernini's High Roman Baroque white marble sculpture depicting the Spanish mystic Saint Teresa swooning on a cloud as a smiling angel prepares to pierce her heart with a golden arrow. Carved between 1647 and 1652 and framed by gilded bronze light rays, it remains in its original architectural setting in the Cornaro Chapel of Santa Maria della Vittoria in Rome.`,
            },

            {
                id: 8,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/venus-of-willendorf.webp',
                answer: 'Paleolithic Sculptor',
                details: 'Venus of Willendorf, 28,000-25,000 BC. Oolitic limestone.',
                description: `Venus of Willendorf is an Upper Paleolithic oolitic limestone figurine depicting a small, plump female figure with braided hair or a woven headdress and no visible facial features. Carved around 28,000–25,000 BC and originally tinted with red ochre, the 4.4-inch statuette was discovered in Austria in 1908 and is now housed in the Naturhistorisches Museum in Vienna.`,
            },
            {
                id: 9,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/accumulation-no-1.webp',
                answer: 'Yayoi Kusama',
                details: 'Accumulation No 1, 1962. Sewn stuffed fabric, paint, and chair fringe.',
                description: `Accumulation No. 1 is Yayoi Kusama's soft sculpture consisting of a scavenged armchair completely covered in white-painted, sewn and stuffed fabric protrusions. Created in New York in 1962 as her first major soft sculpture, the work reflects her obsessive-compulsive repetition and feminist themes; it is now held in the collection of the Museum of Modern Art in New York.`,
            },

            {
                id: 10,
                question: 'Who is the author of this sculpture?',
                image: 'images/sculpture/bust-of-nefertiti.webp',
                answer: 'Thutmose',
                details: 'Bust of Nefertiti, 1345 BC. Painted stucco-coated limestone.',
                description: `Bust of Nefertiti is a painted, stucco-coated limestone portrait bust of Queen Nefertiti, Great Royal Wife of the Egyptian Pharaoh Akhenaten, wearing her signature flat-topped blue crown. Created around 1345 BC by the court sculptor Thutmose, it was unearthed in his Amarna workshop in 1912 and is now housed in the Neues Museum in Berlin.`,
            },

            // {
            //     id: 11,
            //     question: 'Who is the author of this sculpture?',
            //     image: 'images/sculpture/thinker.webp',
            //     answer: 'Auguste Rodin',
            //     details: 'The Thinker, 1904. Bronze.',
            //     description: `The Thinker (Le Penseur) is Auguste Rodin's bronze of a nude man seated on a rock, chin on hand, lost in thought. Conceived in 1880 for The Gates of Hell, it was enlarged in 1902–03; the first monumental cast stands in the garden of the Musée Rodin, Paris.`,

            // },

            // {
            //     id: 12,
            //     question: 'Who is the author of this sculpture?',
            //     image: 'images/sculpture/the-burghers of-calais.webp',
            //     answer: 'Auguste Rodin',
            //     details: 'The Burghers of Calais, 1895. Bronze.',
            //     description: 'The Burghers of Calais is Auguste Rodin's bronze sculpture group depicting six ragged, anguished town elders of Calais walking toward their expected execution to save their besieged city during the Hundred Years' War. Commissioned in 1884 and first unveiled in Calais in 1895, it broke monument conventions by placing the figures at ground level with viewers; original bronze casts stand in collections including the Musée Rodin in Paris and the Rodin Museum in Philadelphia.',
            // },
        ],
    },
    { id: 'painting', title: 'Paintings', cards: [] },
    { id: 'natural', title: 'Natural Places', cards: [] },
    { id: 'manmade', title: 'Man-made Places', cards: [] },
];
