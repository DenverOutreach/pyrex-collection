// Catalog index from the Corning Museum of Glass Pyrex Pattern Library.
// Reference images remain hosted by the Museum and link back to their catalog record.
const CATALOG_ROWS = `
Primary Colors|primary-colors|1945 to 1949|primary colors,yellow,green,red,blue|patterns/RS2010_4_533A_500x.JPG.jpeg
Amoeba|amoeba||amoeba,flowers,brown and white flowers,brown|HFP.024_Amoeba.jpg
Eyes|eyes|1950 to 1959|eye,eyes,turquoise,diamond|patterns/98.4.199_dtl_RGB-apd.jpeg
Desert Dawn (Pink)|desert-dawn-pink|1955 to 1956|pink,specks,speckled,desert|patterns/2010.4.1050_dtl_RGB-apd.jpeg
Desert Dawn (Yellow)|desert-dawn-yellow|1955 to 1956|tan,specks,yellow,speckled|patterns/2010.4.1044_dtl_RGB-apd.jpeg
Snowflake (Black)|snowflake-black|1956 to 1960|snowflakes,black,white,winter|patterns/2010.4.1288B_dtl_RGB-apd.jpeg
Snowflake (Turquoise on White)|snowflake-turquoise-white|1956 to 1963|snowflake,snowflakes,unique,snow|patterns/RS2010_4_1292A_500x.JPG.jpeg
Black Tulip|black-tulip|1956 to 1957|black tulip,black,tulips,flowers|patterns/2010.4.445_dtl_RGB-apd.jpeg
Pink Daisy|pink-daisy|1956 to 1962|flower,pink,pink daisy,white daisies|patterns/2010.4.1509_dtl_RGB-apd.jpeg
Snowflake (Turquoise)|snowflake-turquoise|1956 to 1967|snowflake,snowflakes,unique,snow|patterns/2010.4.1508_dtl_RGB-apd.jpeg
Butterprint (Orange)|butterprint-orange|1957 to 1968|shovel,amish,rooster,chicken|patterns/2010.4.459A_dtl_RGB-apd.jpeg
Butterprint (Turquoise on White)|butterprint-turquoise-white|1957 to 1968|rooster,blue,white,turquoise|patterns/RS2010_4_451_500x.JPG.jpeg
Butterprint (White on Turquoise)|butterprint-white-turquoise|1957 to 1968|blue,white,farmer,shovel|patterns/2010.4.456%20C-Dtl1_RGB-apd.jpeg
Gooseberry (Pink on White)|gooseberry-pink-white|1957 to 1966|gooseberry,pink on white,leaves,berries|patterns/RS2010_4_791B_dtl_500x.jpeg
Gooseberry (White on Pink)|gooseberry-white-pink|1957 to 1966|pink,leaves,white,flowers|patterns/98.4.214_dtl_RGB-apd.jpeg
Gooseberry (Black on White)|gooseberry-black-white|1957 to 1966|leaves,leaf,flower,black|patterns/RS2010_4_1328_dtl_500x.jpeg
Gooseberry (Black on Yellow)|gooseberry-black-yellow|1957 to 1966|gooseberry,black on yellow,berries,leaves|patterns/RS2010_4_1322C_dtl_500x.jpeg
Cradled Decorator Casserole or Pressed Flowers|cradled-decorator-casserole-or-pressed-flowers|1957|black,yellow,beige,pressed flowers|patterns/2010.4.1018_dtl_RGB-apd.jpeg
White Lace or Lace Medallion|white-lace-or-lace-medallion|1957|blue,white,flowers,scroll|patterns/2010.4.449_dtl_RGB-apd.jpeg
Black Needlepoint or Embroidery (Yellow)|black-needlepoint-or-embroidery-yellow|1957|black,tan,flowers,yellow|patterns/2010.4.568_dtl_RGB-apd.jpeg
Butterprint (Pink)|butterprint-pink|1957 to 1968|pink,dutch,corn,rooster|patterns/2010.4.548_dtl_RGB-apd.jpeg
Cinderella Buffet Set or Musical Staff|cinderella-buffet-set-or-musical-staff|1958|black,gold,lines,music|patterns/2010.4.1577_dtl_RGB-apd.jpeg
Rooster Black|rooster-black|1958|sunflower,flowers,rooster,chicken|patterns/2010.4.971_dtl_RGB-apd.jpeg
Barbed Wire|barbed-wire|1958|black,white,opalware,stars|patterns/2010.4.609_dtl1_RGB-apd.jpeg
Scroll Pink|scroll-pink|1958 to 1959|pink,white,scroll pink,pink scroll|patterns/2010.4.969_dtl_RGB-apd.jpeg
Needlepoint or Embroidery (Turquoise)|needlepoint-or-embroidery-turquoise|1958 to 1959|flowers,turquoise,white,blue|patterns/2010.4.622_dtl_RGB-apd.jpeg
Deluxe Chip and Dip Set Gold on Ivory or Golden Scroll|deluxe-chip-and-dip-set-gold-ivory-or-golden-scroll|1958|golden scroll,gold,golden,scroll|patterns/2010.4.426a_dtl_RGB-apd.jpeg
Balloons|balloons|1958|hot air balloons,blue,turquoise,white|patterns/2010.4.425a_dtl_RGB-apd.jpeg
Mod Kitchen|mod-kitchen|1958|fish,carrots,apple,pepper|patterns/2010.4.443_dtl_RGB-apd.jpeg
Deluxe Cinderella Casserole or Golden Hearts|deluxe-cinderella-casserole-or-golden-hearts|1959|hearts,gold hearts,gold,star|patterns/2010.4.611_dtl_RGB-apd.jpeg
Cinderella Buffet Twins|cinderella-buffet-twins|1959|cinderella buffet twins,yellow,brown,brown on yellow|patterns/2010.4.1020c_dtl_RGB-apd.jpeg
Cinderella Twin Server Set|cinderella-twin-server-set|1959|twin server set,blue,green,leaves|patterns/2010.4.1021a_dtl_RGB-apd.jpeg
Cinderella Divided Casserole or Constellation|cinderella-divided-casserole-or-constellation|1959|constellation,cinderella divided casserole,stars,starbursts|patterns/2010.4.600_dtl_RGB-apd.jpeg
Golden Casserole|golden-casserole|1959|gold grapes,grapevine,gold and cream,grapes|patterns/2010.4.599_dtl_RGB-apd.jpeg
Dandelion Duet|dandelion-duet|1959|dandelion duet,dandelion,gold,flowers|patterns/2010.4.602_dtl_RGB-apd.jpeg
Lucky in Love|lucky-love|1959|four leaf clover,green,lucky in love,lucky|patterns/98.4.215_dtl_RGB-apd.jpeg
Snack Server or Compass|snack-server-or-compass|1959|snack server,compass,black on white,starburst|patterns/2010.4.601_dtl_RGB-apd.jpeg
Bluebird Casserole|bluebird-casserole|1959 to 1961|birds and flowers,baby blue,birds on branches,flower|patterns/2010.4.446_dtl_RGB-apd.jpeg
Turquoise Scroll|turquoise-scroll|1959|turquoise scroll,white on turquoise,scroll,turquoise|patterns/2010.4.623_dtl_RGB-apd.jpeg
Golden Branch|golden-branch|1959|golden branch,golden,branch,gold|patterns/2010.4.458_dtl_RGB-apd.jpeg
Floral Casserole|floral-casserole|1960 to 1961|floral casserole,green honeysuckle,honeysuckle,green|patterns/2010.4.1505_dtl_RGB-apd.jpeg
Royal Wheat|royal-wheat|1960|royal wheat,wheat,yellow on white,leaves|patterns/2010.4.441_dtl_RGB-apd.jpeg
Golden Grapes|golden-grapes|1960 to 1961|golden grapes,gold,grapes,delphite|patterns/2010.4.434a_dtl2_RGB-apd.jpeg
Green Wheat|green-wheat|1960|green wheat,wheat,green,blue/green|patterns/2010.4.1506_dtl_RGB-apd.jpeg
Cinderella Serving Casserole or Starburst|cinderella-serving-casserole-or-starburst|1960|starburst,light blue,turquoise,star|patterns/2010.4.968_dtl_RGB-apd.jpeg
Berries|berries|1960|berries,strawberries,leaves,leaf|patterns/2014.4.27_dtl_RGB-apd.jpeg
Golden Acorn|golden-acorn|1960 to 1963|golden acorn,acorn,gold on ivory,gold|patterns/2010.4.1319_dtl_RGB-apd.jpeg
Holiday|holiday|1960|holiday casserole,winter,pinecone,pine|patterns/2010.4.612_dtl_RGB-apd.jpeg
Meadow|meadow|1960|meadow,turquoise,spring,leaves|patterns/2010.4.444__RGB-apd.jpeg
Hex Signs|hex-signs|1960|gold,emblem,brown,tan|patterns/2010.4.420_dtl_RGB-apd.jpeg
Golden Leaf|golden-leaf|1960|golden leaf,gold,leaf,leaves|patterns/2010.4.1513_dtl_RGB-apd.jpeg
Salad Bowl|salad-bowl|1960|salad bowl,salad,green,white on green|patterns/2010.4.421_dtl_RGB-apd.jpeg
Gourmet (Gold)|gourmet-gold|1961|gourmet casserole,gourmet,gold on white,gold|patterns/2010.4.964_dtl2_RGB-apd.jpeg
Gourmet (Black)|gourmet-black|1961|gourmet,gourmet casserole,gourmet black,black on white|patterns/2010.4.963_dtl_RGB-apd.jpeg
Empire Scroll casserole or Vines|empire-scroll-casserole-or-vines|1961|empire scroll,vines,scroll,gold|patterns/2010.4.608_dtl_RGB-apd.jpeg
Royal|royal|1961|royal,decorated lid,blue,rose window|patterns/2010.4.438_dtl_RGB-apd.jpeg
Bride's Casserole|brides-casserole|1961|bride's casserole,bride,light green,green|patterns/2010.4.962_dtl_RGB-apd.jpeg
`;

const CATALOG = CATALOG_ROWS.trim().split('\n').map((line, index) => {
  const [name, slug, years, tagText, imagePath] = line.split('|');
  return { id: slug, name, slug, years, tags: tagText ? tagText.split(',') : [], image: `https://pyrex.cmog.org/sites/pyrex.cmog.org/files/${imagePath}`, source: `https://pyrex.cmog.org/pattern-library/${slug}`, year: Number((years.match(/\d{4}/) || [0])[0]), index };
});

const CATALOG_EXTRA_ROWS = `
Blue Wheat or Hostess Casserole|blue-wheat-or-hostess-casserole|1961|blue wheat,hostess casserole,wheat,light blue|patterns/2010.4.1022_dtl_RGB-apd.jpeg
Sandalwood (Brown on White)|sandalwood-brown-white|1961 to 1962|leaves,vine,ivy,berries|patterns/RS2010_4_1243B_500x.JPG.jpeg
Sandalwood|sandalwood|1961 to 1962|leaves,vine,white,tan|patterns/2010.4.1243A_dtl_RGB-apd.jpeg
Golden Pine|golden-pine|1961|pine,pinecone,gold,acorns|patterns/2010.4.970_dtl_RGB-apd.jpeg
Deluxe Buffet or Golden Poinsettias|deluxe-buffet-or-golden-poinsettias|1961|golden poinsettias,poinsettias,gold,flowers|patterns/2010.4.1516_dtl_RGB-apd.jpeg
Zodiac|zodiac|1961|zodiac casserole,zodiac,gold,forest green green|patterns/2010.4.566_dtl_RGB-apd.jpeg
Golden Tulip Casserole|golden-tulip-casserole|1962 to 1963|golden tulip,golden,tulip,gold|patterns/2010.4.422_dtl_RGB-apd.jpeg
Early American|early-american|1962 to 1971|weathervane,eagle,lamp,lantern|patterns/2010.4.287B_dtl_RGB-apd.jpeg
Frost Garland or Deluxe Hostess Casserole|frost-garland-or-deluxe-hostess-casserole|1962|frost garland,deluxe hostess casserole,frost,winter|patterns/2010.4.613_dtl_RGB-apd.jpeg
Medallion Casserole|medallion-casserole|1962 to 1963|medallion casserole,medallion,vines,leafy vine|patterns/2010.4.1515_dtl_RGB-apd.jpeg
Golden Classic Casserole|golden-classic-casserole|1962 to 1963|golden classic casserole,golden,gold on yellow,light yellow|patterns/2010.4.1514_dtl_RGB-apd.jpeg
Early American (Gold on Brown)|early-american-gold-brown|1962 to 1971|eagle,eary american,early canadian,weathervane|patterns/RS2010_4_280_500x.JPG.jpeg
Sage Scroll|sage-scroll|1962|sage,sage scroll,green scroll,golden scroll casserole|patterns/2010.4.427_dtl_RGB-apd.jpeg
Town and Country|town-and-country|1963 to 1967|orange,white,star,brown|patterns/2010.4.1313_dtl_RGB-apd.jpeg
Town And Country (Orange on White)|town-and-country-orange-white|1963 to 1967|white,harvest,gold,star|patterns/RS2010_4_1316B_dtl_500x.jpeg
Town And Country (Brown on White)|town-and-country-brown-white|1963 to 1967|white,brown,flowers|patterns/RS2010_4_1316A_dtl_500x.jpeg
Town And Country (Brown on White variation)|town-and-country-brown-white-variation|1963 to 1967|white,star,abstract,brown|patterns/RS2010_4_1311A_dtl_500x.jpeg
Town And Country (Brown on Yellow Variation)|town-and-country-brown-yellow-variation|1963 to 1967|yellow,star,abstract,town and country|patterns/RS2010_4_1311B_dtl_500x.jpeg
Town And Country (Brown on Orange Variation)|town-and-country-brown-orange-variation|1963 to 1967|harvest,gold,star,lines|patterns/RS2010_4_1312C_dtl_500x.jpeg
Golden Honeysuckle|golden-honeysuckle|1963 to 1965|golden honeysuckle,golden,gold,honeysuckle|patterns/2010.4.1345_dtl_RGB-apd.jpeg
Blue Tulip|blue-tulip|1964 to 1965|blue tulip,blue,tulip,floral|patterns/2010.4.448_dtl_RGB-apd.jpeg
Ivy|ivy|1964|ivy,chip n' dip,green ivy,vines|patterns/2010.4.598c_dtl_RGB-apd.jpeg
Terra|terra|1964 to 1965|brown,tan stripes,terra,texture|patterns/2010.4.1253C_dtl_RGB-apd.jpeg
Olive Medallion|olive-medallion|1964|olive medallion,olive,medallion,circles|patterns/2010.4.430_dtl_RGB-apd.jpeg
Rainbow Stripes (Sandalwood)|rainbow-stripes-sandalwood|1965 to 1967|tan,stripes,Rainbow Stripes,brown|patterns/2010.4.1301A_dtl_RGB-apd.jpeg
Empire Scroll or Filigree|empire-scroll-or-filigree|1965|empire scroll,filigree,scroll,swirls|patterns/2010.4.614_dtl_RGB-apd.jpeg
Rainbow Stripes (Yellow)|rainbow-stripes-yellow|1965 to 1967|Rainbow Stripes,yellow,white,stripes|patterns/2010.4.1302A_dtl_RGB-apd.jpeg
Regency|regency|1965|regency,brown,yellow,yellow on brown|patterns/2010.4.447_dtl_RGB-apd.jpeg
Green Oak Leaf|green-oak-leaf|1965|loaf pan,oak leaf,green oak leaf,green|patterns/98.4.375_dtl_RGB-apd.jpeg
Floral|floral-0|1965|floral,orange,daisies,leaves|patterns/2010.4.440_dtl_RGB-apd.jpeg
Golden Bouquet|golden-bouquet|1965|golden bouquet,gold,golden,bouquet|patterns/2010.4.615_dtl_RGB-apd.jpeg
Foulard (Light Blue)|foulard-light-blue|1965|foulard,baby blue,blue,star|patterns/2010.4.1025_dtl_RGB-apd.jpeg
Rainbow Stripes (Blue)|rainbow-stripes-blue|1965 to 1967|Rainbow Stripes,blue,stripes,lines|patterns/2010.4.1303A_dtl_RGB-apd.jpeg
Foulard (Mug)|foulard-mug|1965|foulard,star,starburst,yellow|patterns/2010.4.1032_dtl_RGB-apd.jpeg
Rainbow Stripes (Pink)|rainbow-stripes-pink|1965 to 1967|pink stripes,white rim,Rainbow Stripes,white|patterns/2010.4.1300A_dtl_RGB-apd.jpeg
Foulard (Navy Blue)|foulard-navy-blue|1965|navy,star,light blue star,fleur di lis|patterns/2010.4.1024_dtl_RGB-apd.jpeg
Autumn Floral|autumn-floral|1966|brown,floral,square,leaves|patterns/2010.4.541_dtl_RGB-apd.jpeg
Americana (Brown)|americana-brown|1966 to 1969|brown,white,solid,rim|patterns/2010.4.283B_dtl_RGB-apd.jpeg
Autumn Floral (Verde)|autumn-floral-verde|1966|autumn floral,verde,square flowers,square floral|patterns/2010.4.539_dtl_RGB-apd.jpeg
Blue Stripe (Barcode)|blue-stripe-barcode|1966|blue,royal blue,blue stripe,barcode|patterns/2010.4.1307_dtl_RGB-apd.jpeg
Bramble|bramble|1966|green,scroll,gold,ornate|patterns/2010.4.423_dtl_RGB-apd.jpeg
Verd�|verde|1967 to 1972|greenish yellow,berries,olives,verde|patterns/2010.4.1207C_dtl_RGB-apd.jpeg
Golden Rose|golden-rose|1967 to 1968|golden rose,beige,tan,gold|patterns/2010.4.610_dtl_RGB-apd.jpeg
Americana (Blue) or Multitone Blue|americana-blue-or-multitone-blue|1967 to 1969|blue,white,rim,solid|patterns/2010.4.1299A_dtl_RGB-apd.jpeg
Brittany Blue|brittany-blue|1967 to 1968|flowers,blue,brittany blue,swirls|patterns/2010.4.1337B_dtl_RGB-apd.jpeg
Blue Ivy|blue-ivy|1967 to 1968|blue,leaves,ivy,oval|patterns/2010.4.437_dtl_RGB-apd.jpeg
Saxony|saxony|1967 to 1968|blue,bouquet,chickens,roosters|patterns/2010.4.619_dtl_RGB-apd.jpeg
Federal Eagle|federal-eagle|1967 to 1968|eagle,arrow,diamond,white|patterns/2010.4.290A_dtl_RGB-apd.jpeg
Golden Wreath|golden-wreath|1967 to 1968|golden wreath,golden,gold,wreath|patterns/2010.4.1511_dtl_RGB-apd.jpeg
Blue Doily|blue-doily|1968 to 1969|blue doily,blue on white,white flowers,blue & white|patterns/2010.4.617_dtl_RGB-apd.jpeg
Daisy|daisy|1968 to 1973|daisy,daisies,flowers,orange|patterns/2010.4.311A_dtl_RGB-apd.jpeg
Nouveau Floral|nouveau-floral|1968 to 1969|brown,white,flowers,scroll|patterns/2010.4.607_dtl_RGB-apd.jpeg
Golden Garland|golden-garland|1969 to 1970|golden garland,brown,flower,gold|patterns/2010.4.616_dtl_RGB-apd.jpeg
Horizon Blue (Lid Design)|horizon-blue-lid-design|1969 to 1972||patterns/2010.4.1249_dtl_RGB-apd.jpeg
Golden Rosette|golden-rosette|1969 to 1970|tan,brown,flower,rosette|patterns/2010.4.606_dtl_RGB-apd.jpeg
Daisy (Promotional Pattern)|daisy-promotional-pattern|1969 to 1970|daisy,flower,sunflower,yellow|patterns/2010.4.315_dtl_RGB-apd.jpeg
Dots (Green)|dots-green|1969 to 1973|dots,green,green dots,green on white|patterns/2010.4.1214_view2_dtl_RGB.jpeg
Horizon Blue|horizon-blue|1969 to 1972|blue,flowers,white,leaves|patterns/2010.4.1248C_dtl_RGB-apd.jpeg
Dots (Blue)|dots-blue|1969 to 1973|blue,white,dots,circles|patterns/2010.4.1214B_dtl_RGB-apd.jpeg
Dots (Yellow)|dots-yellow|1969 to 1973|dots,yellow,circles,white|patterns/RS2010_4_1214C_dtl_500x.jpeg
Celtic Floral or Hearts Scroll|celtic-floral-or-hearts-scroll|1969 to 1970|red,snowflake,heart,casserole|patterns/2010.4.957_dtl_RGB-apd.jpeg
Dots (Red)|dots-red|1969 to 1973|dots,grid,red,repeat|patterns/RS2010_4_1214D_dtl_500x.jpeg
Sol Flower|sol-flower|1969|brown,black,circles,sol flower|patterns/2010.4.956_dtl_RGB-apd.jpeg
Spirograph|spirograph|1969 to 1970|green,yellow,blue,flower|patterns/2010.4.620_dtl_RGB-apd.jpeg
Willow or Blue Floral|willow-or-blue-floral|1970|blue on white,light blue flowers,navy leaves,willow|patterns/2010.4.476_dtl1_RGB-apd.jpeg
Midnight Bloom or Floral|midnight-bloom-or-floral|1970 to 1971|black,blue,berries,hearts|patterns/2010.4.433_dtl1_RGB-apd.jpeg
Floral Bubbles|floral-bubbles|1970|floral bubbles,flowers,floral,3-D|patterns/2010.4.1517_dtl_RGB-apd.jpeg
Friendship (Orange with Clear Patterned Lid)|friendship-orange-clear-patterned-lid|1971 to 1974|friendship,decorated lid,folk art,pensylvania dutch|patterns/2010.4.383_crop_RGB-apd.jpeg
Wicker or Basket Weave|wicker-or-basket-weave|1971|green,white,wicker,weave|patterns/2010.4.1507_dtl_RGB-apd.jpeg
Arches or Designs Mixer Set|arches-or-designs-mixer-set|1971|arches,orange and brown,gold,orange|patterns/2010.4.1252A_dtl_RGB-apd.jpeg
Green Salad or Green Dot-Squares|green-salad-or-green-dot-squares|1971 to 1972|square,dots,circles,green|patterns/2010.4.419_dtl_RGB-apd.jpeg
Friendship|friendship|1971 to 1974|birds,flower,yellow,red|patterns/2010.4.386_dtl1_RGB-apd.jpeg
Kim Chee|kim-chee|1971 to 1972|yellow,brown,flowers,tan|patterns/2010.4.954_dtl_RGB-apd.jpeg
Moon Deco|moon-deco|1971 to 1972|black,red,circles,dots|patterns/2010.4.966_dtl_RGB-apd.jpeg
Navajo|navajo|1971 to 1972|embroidery,blue brown and white,stitches,brown|patterns/2010.4.435_dtl_RGB-apd.jpeg
Orange Fiesta|orange-fiesta|1971|fruit,orange,yellow,white|patterns/2010.4.953_dtl_RGB-apd.jpeg
Crazy Quilt|crazy-quilt|1971 to 1972|circles,squares,green,blue|patterns/2010.4.958_dtl_RGB-apd.jpeg
Seville|seville|1971 to 1972|white lid,asian style pattern,flowers,yellow|patterns/2010.4.624_dtl_RGB-apd.jpeg
Friendship (Variation)|friendship-variation|1971 to 1974|friendship,orange,flowers,red birds|patterns/RS2010_4_390_500x.JPG.jpeg
Friendship (Lid Variation)|friendship-lid-variation|1971 to 1974|decorated lid,folk art,pensylvania dutch,birds|patterns/RS2010_4_1596_500x.JPG.jpeg
Friendship (Red with Clear Patterned Lid)|friendship-red-clear-patterned-lid|1971 to 1974|friendship,folk art,birds,flowers|patterns/2010.4.388_crop_RGB-apd.jpeg
Spring Blossom Green|spring-blossom-green|1972 to 1979|spring blossom green,spring blossom green 1,white on green,avocado|patterns/2010.4.348_dtl_RGB-apd.jpeg
Spring Blossom Green I (Green on White)|spring-blossom-green-i-green-white|1972 to 1979|spring blossom green,spring blossom green 1,green on white,avocado|patterns/RS2010_4_360_ab_500x.JPG.jpeg
Snowflake Blue|snowflake-blue|1972 to 1975|snowflake,garland,snowflakes,snowflake drops|patterns/2010.4.403C_dtl_RGB-apd.jpeg
Snowflake Blue (Blue on White)|snowflake-blue-blue-white|1972 to 1975|garland,snowflake,snowflakes,snowflake drops|patterns/RS2010_4_404A_500x.JPG.jpeg
Old Town Blue|old-town-blue|1972 to 1982|old town blue,blue on white,navy blue,floral|patterns/RS2010_4_489_500x.JPG.jpeg
Butterfly Gold|butterfly-gold|1972 to 1981|flower,yellow,gold,leaves|patterns/2010.4.296B_dtl1_RGB-apd.jpeg
Raffia or Brown Onion|raffia-or-brown-onion|1973|raffia,brown onion,dark brown,light brown|patterns/2010.4.605_dtl_RGB-apd.jpeg
Espa�ol or Ocean Filigree|espa%C3%B1ol-or-ocean-filigree|1973|light green,blue,scrolls,ocean filigree|patterns/2010.4.621_dtl_RGB-apd.jpeg
Vintage or Vintage Grapes|vintage-or-vintage-grapes|1973|vintage,vintage grapes,grapes,vines|patterns/2010.4.959_dtl_RGB-apd.jpeg
Cosmopolitan Hot Casserole Set|cosmopolitan-hot-casserole-set|1973|Cosmopolitan,hotplate,concentric circles,bullseye|patterns/2010.4.967_dtl_RGB-apd.jpeg
New Holland|new-holland|1973 to 1974|new holland,dutch,pennsylvania dutch,hearts|patterns/2010.4.432_dtl_RGB-apd.jpeg
Old Orchard|old-orchard|1974 to 1978|old orchard,fruit,butterscotch,apple|patterns/2010.4.603_dtl_RGB-apd.jpeg
Pueblo|pueblo|1974|pueblo,weaving,basket,basket weave|patterns/2010.4.965_dtl_RGB-apd.jpeg
Flameglo|flameglo|1974 to 1976|flameglo,orange,flames,ombre|patterns/2010.4.1262B_dtl_RGB-apd.jpeg
Homestead|homestead|1976 to 1980|homestead,blue,swirl,blue onion|patterns/2010.4.711B_dtl_RGB-apd.jpeg
Daisy Silhouette (from the Designer Collection)|daisy-silhouette-designer-collection|1978|daisy,daisy silhouette,silhouette,flowers|patterns/2010.4.546_dtl_RGB-apd.jpeg
Terra Cotta Rose (from the Designer Collection)|terra-cotta-rose-designer-collection|1978|terra cotta rose,rose,terra cotta,southwest|patterns/2010.4.547_dtl_RGB-apd.jpeg
Dynasty (from the Designer Collection)|dynasty-designer-collection|1978|dynasty,dynasty rose,designer collection,rose|patterns/2010.4.549_dtl_RGB-apd.jpeg
Woodland|woodland|1978 to 1983|brown,floral,flowers,wood|patterns/2010.4.1266C_dtl_RGB-apd.jpeg
Spices (from the Designer Collection)|spices-designer-collection|1978|spices,designer collection,tan on brown,tan|patterns/2010.4.545_dtl_RGB-apd.jpeg
Wheat (from the Designer Collection)|wheat-designer-collection|1978|wheat,designer collection,harvest,fall|patterns/2010.4.461_dtl_RGB-apd.jpeg
Spring Blossom Green 2|spring-blossom-green-2|1979 to 1981|spring blossom green,spring blossom green 2,flowers,blooms|patterns/2010.4.345C_dtl_RGB-apd.jpeg
Autumn Harvest|autumn-harvest|1979 to 1986|wheat,brown,silhouette,tan|patterns/2010.4.460C_dtl_RGB-apd.jpeg
Butterfly Gold 2|butterfly-gold-2|1979 to 1981|butterfly,flower,yellow,orange|patterns/2010.4.310A_dtl_RGB-apd.jpeg
Stack N' Snack or Speckled Lines|stack-n-snack-or-speckled-lines|1980 to 1983|stack n' snack,speckled,speckled lines,speckle|patterns/2010.4.1545a_dtl_RGB-apd.jpeg
Sprig or Trailing Flowers (from the Hospitality Collection)|sprig-or-trailing-flowers-hospitality-collection|1980|trailing flowers,sprig,floral sprays,sprays|patterns/2010.4.551_dtl_RGB-apd.jpeg
Trailing Flowers or Sprig (from the Hospitality Collection)|trailing-flowers-or-sprig-hospitality-collection|1980|trailing flowers,sprig,hospitality collection,cream|patterns/2010.4.550_dtl_RGB-apd.jpeg
Garden Medley|garden-medley|1980 to 1981|garden medley,bouquet,garden,spring|patterns/2010.4.618_dtl_RGB-apd.jpeg
Forest Fancies|forest-fancies|1981 to 1986|mushroom,toadstool,grass,specks|patterns/2010.4.378C_dtl_RGB-apd.jpeg
Shenandoah|shenandoah|1981 to 1986|flower,green,leaves,daisy|patterns/2010.4.1285C_dtl_RGB-apd.jpeg
Colonial Mist (Blue on White)|colonial-mist-blue-white|1983 to 1986|colonial mist,flowers,sprig,spray|patterns/RS2010_4_1333C_500x.JPG.jpeg
Colonial Mist|colonial-mist|1983 to 1986|flowers,blue,daisy,light blue|patterns/2010.4.1335A_dtl_RGB-apd.jpeg
`;

for (const [index, line] of CATALOG_EXTRA_ROWS.trim().split('\n').entries()) {
  const [name, slug, years, tagText, imagePath] = line.split('|');
  const item = { id: slug, name, slug, years, tags: tagText ? tagText.split(',') : [], image: `https://pyrex.cmog.org/sites/pyrex.cmog.org/files/${imagePath}`, source: `https://pyrex.cmog.org/pattern-library/${slug}`, year: Number((years.match(/\d{4}/) || [0])[0]), index: CATALOG.length + index };
  const existing = CATALOG.find(pattern => pattern.id === item.id);
  if (existing) { if (item.image && item.image !== existing.image) existing.images = [existing.image, item.image]; }
  else CATALOG.push(item);
}

const CATALOG_VARIANT_IMAGES = [
  ['golden-wreath', 'patterns/2010.4.1511_dtl_alt_RGB-apd.jpeg'],
  ['willow-or-blue-floral', 'patterns/2010.4.476_dtl2_RGB-apd.jpeg'],
  ['friendship', 'patterns/2010.4.386_dtl2_RGB-apd.jpeg']
];
CATALOG_VARIANT_IMAGES.forEach(([id, path]) => {
  const pattern = CATALOG.find(item => item.id === id);
  if (pattern) pattern.images = [...new Set([...(pattern.images || [pattern.image]), `https://pyrex.cmog.org/sites/pyrex.cmog.org/files/${path}`])];
});

const primaryColors = CATALOG.find(item => item.id === 'primary-colors');
if (primaryColors) primaryColors.images = [
  'https://pyrex.cmog.org/sites/pyrex.cmog.org/files/patterns/RS2010_4_533A_500x.JPG.jpeg',
  'https://pyrex.cmog.org/sites/pyrex.cmog.org/files/patterns/RS2010_4_533B_500x.JPG.jpeg',
  'https://pyrex.cmog.org/sites/pyrex.cmog.org/files/patterns/RS2010_4_533C_500x.JPG.jpeg',
  'https://pyrex.cmog.org/sites/pyrex.cmog.org/files/patterns/RS2010_4_533D_500x.JPG.jpeg'
];

