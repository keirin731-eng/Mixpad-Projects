/**
 * Site content definition for Crescendo Shelties.
 *
 * All user-facing strings live in this module so that content can be
 * swapped out for a microCMS response in the future without touching
 * any component logic. Keep shapes stable; extend rather than rename.
 */

export type NavItem = {
  label: string;
  href: string;
};

export type HeroContent = {
  subtitle: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export type AboutParagraph = string;

export type AboutContent = {
  kennelName: string;
  tagline: string;
  heading: string;
  paragraphs: AboutParagraph[];
};

export type RegistrationInfo = {
  businessName: string;
  address: string;
  category: string;
  registrationNumber: string;
  registeredOn: string;
  validUntil: string;
  responsiblePerson: string;
  issuedBy: string;
};

export type SiteContent = {
  brand: string;
  nav: NavItem[];
  hero: HeroContent;
  about: AboutContent;
  registration: RegistrationInfo;
  footer: {
    copyrightHolder: string;
  };
};

export const siteContent: SiteContent = {
  brand: "Crescendo Shelties",
  nav: [
    { label: "Meet the Dogs", href: "#meet-the-dogs" },
    { label: "Breed Info", href: "#breed-info" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    subtitle: "Elegance on Four Paws",
    title: "OUR MAGNIFICENT SHELTIE FAMILY",
    description:
      "大阪・枚方の小さなシェルティ専門犬舎。健やかな血統と豊かな性格を大切に、家族の一員となる一頭をお届けします。",
    imageSrc: "/hero.png",
    imageAlt:
      "Crescendo Shelties の家族写真 — 並んで佇む4頭のシェットランド・シープドッグ",
  },
  about: {
    kennelName: "Crescendo Shelties",
    tagline: "シェルティへの愛と情熱",
    heading: "About Us",
    paragraphs: [
      "Crescendo Shelties（クレッシェンド・シェルティーズ）は、大阪府枚方市に居を構える、シェットランド・シープドッグ専門の小さな犬舎です。",
      "私たちがシェルティと出会ったのは、もう何十年も前のこと。気品ある佇まい、聡明で穏やかな眼差し、そして家族に寄り添う温かな性格に心を奪われて以来、ずっとこの犬種と歩んできました。",
      "血統の美しさはもちろん、健康と気質を何よりも大切にし、母犬・父犬の系統を丁寧に選び抜いています。子犬たちは生まれたその日から家族の一員として育て、人と暮らす喜びを知った状態で新しいご家族のもとへ送り出します。",
      "これから家族にシェルティを迎えたい方、長くこの犬種と暮らしてきた方、どちらの想いにも寄り添える犬舎でありたいと願っています。",
    ],
  },
  registration: {
    businessName: "CRESCENDO",
    address: "枚方市藤阪東町2-16-6",
    category: "販売",
    registrationNumber: "第 3430-1 号",
    registeredOn: "平成 30 年 4 月 16 日",
    validUntil: "令和 10 年 4 月 15 日",
    responsiblePerson: "金丸 直子",
    issuedBy: "大阪府",
  },
  footer: {
    copyrightHolder: "Crescendo Shelties",
  },
};
