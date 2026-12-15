// Static copy of the legacy/index.html content. Used when Supabase is not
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

type Row = [Equipment["category"], string, string, string, string[]];
// [category, rider label (Latin), name_ka, description, specs]
const ROWS: Row[] = [
  ["SOUND", "JBL VTX A12", "Line array მოდული", "დიდი კონცერტებისა და ფესტივალებისთვის.", ["3-ზოლიანი", "line array"]],
  ["SOUND", "JBL VTX B28", "საბვუფერი", "ღრმა ბასი VTX სისტემისთვის.", ["2×18″"]],
  ["SOUND", "JBL SRX835P", "აქტიური დინამიკი", "საშუალო და დიდი ღონისძიებები.", ["3-ზოლიანი", "15″"]],
  ["SOUND", "JBL SRX828SP", "აქტიური საბვუფერი", "SRX სისტემის ბასი.", ["2×18″"]],
  ["SOUND", "JBL PRX915", "აქტიური დინამიკი", "ქორწილები და კორპორატიული ღონისძიებები.", ["15″"]],
  ["SOUND", "JBL PRX918XLF", "აქტიური საბვუფერი", "კომპაქტური და მძლავრი.", ["18″"]],
  ["SOUND", "JBL EON715", "აქტიური დინამიკი", "მცირე ღონისძიებები და პრეზენტაციები.", ["15″", "Bluetooth"]],
  ["SOUND", "JBL PRX ONE", "სვეტური სისტემა", "კონფერენციები და ცერემონიები, ჩაშენებული მიქშერით.", ["column", "მიქშერი"]],
  ["SOUND", "JBL SRX812P", "სცენის მონიტორი", "მუსიკოსებისა და DJ-ისთვის.", ["12″"]],
  ["SOUND", "Digital mixer", "ციფრული პულტი", "ცოცხალი ბენდები და დიდი ღონისძიებები.", ["32 არხი"]],
  ["SOUND", "Wireless mic", "უსადენო მიკროფონები", "წამყვანისთვის და სცენისთვის.", ["ხელის", "ყურსასმენი", "ლაველიერი"]],
  ["LIGHT", "Wash MH", "Wash moving head", "თანაბარი ფერადი შუქი სცენასა და დარბაზზე.", ["RGBW", "zoom"]],
  ["LIGHT", "Beam MH", "Beam moving head", "მკვეთრი სხივები ჰაერში.", ["ვიწრო სხივი", "პრიზმა"]],
  ["LIGHT", "Spot MH", "Spot moving head", "გობო-ნახატები და წერტილოვანი შუქი.", ["გობო", "ფოკუსი"]],
  ["LIGHT", "Uplight", "უსადენო აფლაითები", "კედლები, სვეტები და დეკორი კაბელების გარეშე.", ["ბატარეა", "RGBWA+UV", "უსადენო DMX"]],
  ["LIGHT", "LED bar 1m", "მეტრიანი LED ბარები", "ხაზოვანი ეფექტები სცენაზე, ტრასზე, ფასადზე.", ["1 მ", "პიქსელური"]],
  ["LIGHT", "LED PAR", "LED PAR პროჟექტორები", "ფერადი ფონური განათება.", ["RGBW", "DMX"]],
  ["LIGHT", "Strobe", "სტრობი და ბლაინდერი", "დინამიკური ეფექტები კონცერტებზე.", ["თეთრი"]],
  ["LIGHT", "DMX", "მართვის პულტი", "მთელი განათების სცენარი, ოპერატორით.", ["ოპერატორი"]],
  ["FX", "Hazer", "ნისლის აპარატი", "სხივებს ჰაერში ხილულს ხდის.", ["თხელი ნისლი"]],
  ["FX", "Smoke", "კვამლის აპარატი", "სქელი კვამლი გამოსვლებისთვის.", ["მძლავრი"]],
  ["FX", "Cold spark", "ცივი ნაპერწკლები", "პირველი ცეკვა, გამოსვლა, ფინალი.", ["შიდა სივრცე"]],
  ["FX", "Low fog", "დაბალი ნისლი", "იატაკზე გაწოლილი ნისლი პირველი ცეკვისთვის.", ["მძიმე ნისლი"]],
  ["STAGE", "Stage deck", "მოდულური სცენა", "ალუმინის პლატფორმები, კიბეები, skirt.", ["0,4–1,2 მ"]],
  ["STAGE", "Riser", "DJ და ბენდის რაიზერები", "დაბალი მობილური პლატფორმები.", ["მობილური"]],
  ["TRUSS", "Box truss roof", "ტრასის გადახურვა", "სახურავი წყალგაუმტარი საფარით და ბალასტით.", ["შავი", "ვერცხლისფერი"]],
  ["TRUSS", "Truss tower", "ტრასის კოლონები", "განათების, ეკრანებისა და დინამიკების დასაკიდი.", ["სადგამით"]],
  ["SCREEN", "LED wall", "LED ეკრანი", "სცენის ფონი, ვიდეო და ტრანსლაცია.", ["მოდულური", "შიდა და გარე"]],
  ["SCREEN", "TV 55–75″", "ტელევიზორები სადგამით", "პრეზენტაციები და რეგისტრაციის ზონა.", ["55–75″"]],
];

export const FALLBACK_EQUIPMENT: Equipment[] = ROWS.map(
  ([category, badge, name_ka, description_ka, specs], i) => {
    const jbl = badge.startsWith("JBL ");
    return {
      id: `fallback-${i + 1}`,
      category,
      brand: jbl ? "JBL" : null,
      model: jbl ? badge.slice(4) : null,
      badge,
      name_ka,
      specs,
      description_ka,
      image_url: null,
      price_from: null,
      quantity: 1,
      is_active: true,
      sort: i + 1,
    };
  },
);

export const FALLBACK_SETS: EventSet[] = [
  {
    id: "fallback-S", code: "S", name: "SET S",
    audience_ka: "ქორწილი ან წვეულება, 150-მდე სტუმარი",
    screen_ka: "LED ეკრანი 3×2 მ",
    stage_ka: "4×3 მ, სიმაღლე 0,4 მ",
    roof_ka: "ტრასი 5×4 მ",
    light_ka: "4 moving head, 8 LED PAR",
    sound_ka: "JBL PRX915 + 2 საბვუფერი",
    short_ka: ["3×2", "4×3", "5×4", "4 MH", "2+2"],
    price_from: null, is_featured: false, sort: 1,
  },
  {
    id: "fallback-M", code: "M", name: "SET M",
    audience_ka: "კორპორატიული ან კონცერტი, 500-მდე სტუმარი",
    screen_ka: "LED ეკრანი 5×3 მ",
    stage_ka: "8×6 მ, სიმაღლე 0,8 მ",
    roof_ka: "ტრასი 9×7 მ",
    light_ka: "8 moving head, 12 LED PAR, ნისლი",
    sound_ka: "JBL line array 2×4 + 4 საბვუფერი",
    short_ka: ["5×3", "8×6", "9×7", "8 MH", "2×4"],
    price_from: null, is_featured: true, sort: 2,
  },
  {
    id: "fallback-L", code: "L", name: "SET L",
    audience_ka: "ფესტივალი ან ღია ცის კონცერტი, 500-ზე მეტი",
    screen_ka: "LED 6×4 მ + გვერდითი ეკრანები",
    stage_ka: "12×8 მ, სიმაღლე 1,2 მ",
    roof_ka: "ტრასი 13×9 მ",
    light_ka: "12 moving head, 16 LED PAR, DMX",
    sound_ka: "JBL VTX 2×8 + 8 საბვუფერი",
    short_ka: ["6×4", "12×8", "13×9", "12 MH", "2×8"],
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
