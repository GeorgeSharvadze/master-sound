// Static copy of the original index.html content. Used when Supabase is not
// configured or unreachable, and as the seed source for the database.
import type { Category, Equipment, EventSet, Settings } from "./types";

export const FALLBACK_CATEGORIES: Category[] = [
  { slug: "SOUND", name_ka: "ხმა", sort: 1 },
  { slug: "LIGHT", name_ka: "განათება", sort: 2 },
  { slug: "FX", name_ka: "ეფექტები", sort: 3 },
  { slug: "STAGE", name_ka: "სცენა", sort: 4 },
  { slug: "TRUSS", name_ka: "გადახურვა", sort: 5 },
  { slug: "SCREEN", name_ka: "ეკრანი", sort: 6 },
];

type Row = [Equipment["category"], string, string, string[], string, string?];
// [category, badge, name_ka, specs, description, brand+model when branded]
const ROWS: Row[] = [
  ["SOUND", "JBL", "JBL VTX A12", ["Line array", "3-ზოლიანი"], "პროფესიონალური line array მოდული დიდი კონცერტებისა და ფესტივალებისთვის.", "VTX A12"],
  ["SOUND", "JBL", "JBL VTX B28", ["საბვუფერი", "2×18″"], "ორმაგი 18-დიუმიანი საბვუფერი VTX სისტემისთვის — ღრმა, მძლავრი ბასი.", "VTX B28"],
  ["SOUND", "JBL", "JBL SRX835P", ["აქტიური", "3-ზოლიანი 15″"], "მძლავრი აქტიური დინამიკი საშუალო და დიდი ღონისძიებებისთვის.", "SRX835P"],
  ["SOUND", "JBL", "JBL SRX828SP", ["აქტიური საბვუფერი", "2×18″"], "აქტიური ორმაგი საბვუფერი SRX სერიისთვის.", "SRX828SP"],
  ["SOUND", "JBL", "JBL PRX915", ["აქტიური", "15″"], "უნივერსალური დინამიკი ქორწილებისა და კორპორატიული ღონისძიებებისთვის.", "PRX915"],
  ["SOUND", "JBL", "JBL PRX918XLF", ["აქტიური საბვუფერი", "18″"], "კომპაქტური და მძლავრი საბვუფერი PRX სისტემისთვის.", "PRX918XLF"],
  ["SOUND", "JBL", "JBL EON715", ["აქტიური", "15″", "Bluetooth"], "მსუბუქი დინამიკი მცირე ღონისძიებებისა და პრეზენტაციებისთვის.", "EON715"],
  ["SOUND", "JBL", "JBL PRX ONE", ["სვეტური სისტემა", "მიქშერით"], "სვეტური აკუსტიკა ჩაშენებული მიქშერით — კონფერენციები, ცერემონიები.", "PRX ONE"],
  ["SOUND", "JBL", "JBL SRX812P", ["სცენის მონიტორი", "12″"], "მძლავრი მონიტორი სცენაზე მუსიკოსებისა და DJ-ისთვის.", "SRX812P"],
  ["SOUND", "MIX", "ციფრული მიქშერული პულტი", ["32 არხი", "ცოცხალი ხმა"], "ციფრული პულტი ცოცხალი ბენდებისა და დიდი ღონისძიებებისთვის."],
  ["SOUND", "MIC", "უსადენო მიკროფონები", ["ხელის", "ყურსასმენი", "ლაველიერი"], "უსადენო მიკროფონების კომპლექტი წამყვანისთვის და სცენისთვის."],
  ["LIGHT", "WASH", "Wash moving head", ["LED", "RGBW", "zoom"], "ფართო, თანაბარი ფერადი შუქი სცენისა და დარბაზისთვის."],
  ["LIGHT", "BEAM", "Beam moving head", ["ვიწრო სხივი", "პრიზმა"], "მკვეთრი სხივები ჰაერში — კონცერტისა და ცეკვის ზონის ეფექტი."],
  ["LIGHT", "SPOT", "Spot moving head", ["გობო", "ფოკუსი"], "გობო-ნახატები და ზუსტი წერტილოვანი განათება სცენაზე."],
  ["LIGHT", "UPLIGHT", "უსადენო აფლაითები", ["ბატარეაზე", "RGBWA+UV", "უსადენო DMX"], "კედლების, სვეტებისა და დეკორის განათება — კაბელების გარეშე."],
  ["LIGHT", "LED BAR", "მეტრიანი LED ბარები", ["1 მ", "პიქსელური"], "ხაზოვანი ეფექტები სცენის ფრონტზე, ტრასზე და ფასადზე."],
  ["LIGHT", "PAR", "LED PAR პროჟექტორები", ["RGBW", "DMX"], "ფერადი ფონური განათება სცენისა და დარბაზისთვის."],
  ["LIGHT", "STROBE", "სტრობოსკოპი / ბლაინდერი", ["თეთრი", "ციმციმი"], "დინამიკური ეფექტები კონცერტებისა და წვეულებებისთვის."],
  ["LIGHT", "DMX", "DMX მართვის პულტი", ["ოპერატორით"], "მთელი განათების ზუსტი მართვა და სცენარი ღონისძიებისთვის."],
  ["FX", "HAZE", "ნისლის აპარატი (Hazer)", ["თხელი ნისლი"], "სხივებს ჰაერში ხილულს ხდის — აუცილებელია beam-ებთან."],
  ["FX", "SMOKE", "კვამლის აპარატი", ["მძლავრი"], "სქელი კვამლი გამოსვლებისა და ეფექტური მომენტებისთვის."],
  ["FX", "SPARK", "ცივი ნაპერწკლები", ["უსაფრთხო", "შიდა სივრცე"], "ცივი ნაპერწკლის ფონტანები — პირველი ცეკვა, გამოსვლა, ფინალი."],
  ["FX", "LOW FOG", "დაბალი ნისლი", ["„ღრუბლებზე ცეკვა“"], "იატაკზე გაწოლილი ნისლი პირველი ცეკვისთვის."],
  ["STAGE", "STAGE", "მოდულური სცენა", ["ალუმინი", "0,4–1,2 მ"], "ალუმინის პლატფორმები, რეგულირებადი სიმაღლე, კიბეები და skirt."],
  ["STAGE", "RISER", "DJ და ბენდის რაიზერები", ["მობილური"], "დაბალი პლატფორმები DJ-ისთვის, დრამისთვის და ბენდისთვის."],
  ["TRUSS", "TRUSS", "Box truss გადახურვა", ["შავი", "ვერცხლისფერი", "საფარით"], "ტრასის სახურავი წყალგაუმტარი საფარით და ბალასტით."],
  ["TRUSS", "TOWER", "ტრასის კოლონები", ["სადგამით"], "განათების, ეკრანებისა და დინამიკების დასაკიდი დგარები."],
  ["SCREEN", "LED", "LED ეკრანი", ["მოდულური", "შიდა / გარე"], "სცენის ფონი, ვიდეო, ლოგო და ტრანსლაცია — სასურველი ზომით."],
  ["SCREEN", "TV", "ტელევიზორები სადგამით", ["55–75″"], "პრეზენტაციებისა და რეგისტრაციის ზონისთვის."],
];

export const FALLBACK_EQUIPMENT: Equipment[] = ROWS.map(
  ([category, badge, name_ka, specs, description_ka, model], i) => ({
    id: `fallback-${i + 1}`,
    category,
    brand: model ? "JBL" : null,
    model: model ?? null,
    badge,
    name_ka,
    specs,
    description_ka,
    image_url: null,
    price_from: null,
    quantity: 1,
    is_active: true,
    sort: i + 1,
  }),
);

export const FALLBACK_SETS: EventSet[] = [
  {
    id: "fallback-S", code: "S", name: "SET S",
    audience_ka: "ქორწილი, წვეულება · 150-მდე სტუმარი",
    screen_ka: "LED ეკრანი 3×2 მ",
    stage_ka: "სცენა 4×3 მ, სიმაღლე 0,4 მ",
    roof_ka: "ტრასის გადახურვა 5×4 მ",
    light_ka: "4 moving head, 8 LED PAR",
    sound_ka: "აქტიური აკუსტიკა + 2 საბვუფერი, 2 მიკროფონი",
    price_from: null, is_featured: false, sort: 1,
  },
  {
    id: "fallback-M", code: "M", name: "SET M",
    audience_ka: "კორპორატიული, კონცერტი · 500-მდე სტუმარი",
    screen_ka: "LED ეკრანი 5×3 მ",
    stage_ka: "სცენა 8×6 მ, სიმაღლე 0,8 მ",
    roof_ka: "ტრასის გადახურვა 9×7 მ",
    light_ka: "8 moving head, 12 LED PAR, კვამლი",
    sound_ka: "Line array 2×4 + 4 საბვუფერი, მონიტორები",
    price_from: null, is_featured: true, sort: 2,
  },
  {
    id: "fallback-L", code: "L", name: "SET L",
    audience_ka: "ფესტივალი, ღია ცის კონცერტი · 500+ სტუმარი",
    screen_ka: "LED ეკრანი 6×4 მ + გვერდითი ეკრანები",
    stage_ka: "სცენა 12×8 მ, სიმაღლე 1,2 მ",
    roof_ka: "ტრასის გადახურვა 13×9 მ",
    light_ka: "12 moving head, 16 LED PAR, DMX",
    sound_ka: "Line array 2×8 + 8 საბვუფერი, სრული მონიტორინგი",
    price_from: null, is_featured: false, sort: 3,
  },
];

export const FALLBACK_SETTINGS: Settings = {
  whatsapp: "995555215115",
  phone2: "995593697007",
  instagram: "",
  facebook: "",
  tiktok: "",
};
