import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Evidence } from '../data/types.ts';
import { evidenceLabels } from '../data/labels.ts';
import { licenceLabels, photosFor, referenceDate } from '../data/reference.ts';
import { useLang } from '../i18n/index.tsx';
import type { Lang } from '../i18n/index.tsx';

const link = (href: string, text: string) => (
  <a href={href} target="_blank" rel="noreferrer">
    {text}
  </a>
);
const inat = link('https://www.inaturalist.org', 'iNaturalist');
const gbif = link('https://www.gbif.org', 'GBIF');
const pubchem = link('https://pubchem.ncbi.nlm.nih.gov', 'PubChem');

interface AboutText {
  title: string;
  intro: string;
  evidenceTitle: string;
  evidenceLead: string;
  evidenceNote: string;
  sourcesTitle: string;
  sources: ReactNode[];
  refreshed: (date: string) => string;
  locationTitle: string;
  location: string;
  gatherTitle: string;
  gather: string[];
  creditsTitle: string;
  credits: string;
  source: string;
}

const text: Record<Lang, AboutText> = {
  en: {
    title: 'About and sources',
    intro:
      '“Simples” is the old word for medicinal herbs used one at a time, on their own, before anyone compounded them into remedies. This site keeps to that idea: one page per plant or mushroom, saying plainly what it is used for, what is in it, how sure anyone is that it works, and where it grows.',
    evidenceTitle: 'How sure is “used for”?',
    evidenceLead: 'Every medicinal use carries one of three marks.',
    evidenceNote:
      'The marks are editorial summaries of published reviews, not a substitute for them. A plant with good trial evidence can still be the wrong choice for you, and “traditional” does not mean safe.',
    sourcesTitle: 'Where the information comes from',
    sources: [
      <>
        <strong>Uses, compounds and safety</strong> are written for this site from pharmacognosy
        references, herbal monographs and published reviews. They need review by a qualified
        herbalist or pharmacist before this site is relied on.
      </>,
      <>
        <strong>Nearby records and seasons</strong> are fetched live from {inat}, where volunteers
        log and confirm sightings. More records means more people looking, not only more plants.
      </>,
      <>
        <strong>World range maps</strong> are drawn from records held by {gbif}, the Global
        Biodiversity Information Facility.
      </>,
      <>
        <strong>Structure drawings and formulas</strong> come from {pubchem}.
      </>,
      <>
        <strong>Place search</strong> uses Open-Meteo’s geocoder, and the base map is ©
        OpenStreetMap contributors.
      </>,
    ],
    refreshed: (date) => `Reference data last refreshed on ${date}.`,
    locationTitle: 'Your location',
    location:
      'Location is optional. If you set one, it is rounded to about 1 km and sent to iNaturalist to count records around that point. It is stored in this browser only, and “Forget my location” removes it.',
    gatherTitle: 'Gathering responsibly',
    gather: [
      'Identify every specimen, every time. Several entries have deadly lookalikes.',
      'Check who owns the land and what local law protects before you pick.',
      'Take a little from plentiful patches and nothing from scarce ones.',
      'Avoid roadsides, sprayed field edges and polluted ground.',
    ],
    creditsTitle: 'Photo credits',
    credits:
      'Photographs are by iNaturalist contributors and are used under the licence shown. Each one is also credited where it appears.',
    source: 'source',
  },
  vi: {
    title: 'Giới thiệu và nguồn',
    intro:
      '“Simples” là một từ tiếng Anh cổ chỉ những vị thuốc dùng riêng lẻ, từng vị một, trước khi được phối thành bài thuốc. Trang này giữ đúng tinh thần đó: mỗi cây hay mỗi loài nấm một trang, nói rõ nó được dùng để làm gì, chứa những gì, mức độ chắc chắn về tác dụng đến đâu, và nó mọc ở đâu.',
    evidenceTitle: 'Công dụng chắc chắn đến mức nào?',
    evidenceLead: 'Mỗi công dụng làm thuốc đều mang một trong ba dấu sau.',
    evidenceNote:
      'Các dấu này là phần tóm lược của người biên soạn từ những bài tổng quan đã công bố, không thay thế cho chính các bài đó. Một cây có bằng chứng thử nghiệm tốt vẫn có thể không hợp với bạn, và “truyền thống” không có nghĩa là an toàn.',
    sourcesTitle: 'Thông tin lấy từ đâu',
    sources: [
      <>
        <strong>Công dụng, hoạt chất và độ an toàn</strong> được viết riêng cho trang này dựa trên
        tài liệu dược liệu học, chuyên luận dược thảo và các bài tổng quan đã công bố. Phần này cần
        được một dược sĩ hoặc thầy thuốc y học cổ truyền có chuyên môn rà soát trước khi dùng trang
        này làm căn cứ.
      </>,
      <>
        <strong>Ghi nhận quanh bạn và mùa vụ</strong> được lấy trực tiếp từ {inat}, nơi tình nguyện
        viên ghi lại và xác nhận các lần bắt gặp. Nhiều ghi nhận hơn có nghĩa là nhiều người để ý
        hơn, chứ không chỉ là nhiều cây hơn.
      </>,
      <>
        <strong>Bản đồ phân bố thế giới</strong> được vẽ từ các ghi nhận lưu tại {gbif}, Cơ sở
        Thông tin Đa dạng Sinh học Toàn cầu.
      </>,
      <>
        <strong>Hình cấu trúc và công thức</strong> lấy từ {pubchem}.
      </>,
      <>
        <strong>Tìm địa danh</strong> dùng dịch vụ định vị của Open-Meteo, còn bản đồ nền là ©
        những người đóng góp cho OpenStreetMap.
      </>,
    ],
    refreshed: (date) => `Dữ liệu tham chiếu được cập nhật lần cuối ngày ${date}.`,
    locationTitle: 'Vị trí của bạn',
    location:
      'Bạn không bắt buộc phải chọn vị trí. Nếu chọn, vị trí được làm tròn đến khoảng 1 km và gửi tới iNaturalist để đếm số ghi nhận quanh điểm đó. Nó chỉ được lưu trong trình duyệt này, và “Xóa vị trí của tôi” sẽ xóa nó.',
    gatherTitle: 'Thu hái có trách nhiệm',
    gather: [
      'Nhận dạng từng cây, từng tai nấm, lần nào cũng vậy. Một số loài ở đây có loài dễ nhầm gây chết người.',
      'Trước khi hái, hãy tìm hiểu đất thuộc về ai và luật địa phương bảo vệ những gì.',
      'Chỗ nào mọc nhiều thì hái ít, chỗ nào hiếm thì không hái.',
      'Tránh ven đường, bờ ruộng có phun thuốc và đất ô nhiễm.',
    ],
    creditsTitle: 'Ghi công ảnh',
    credits:
      'Ảnh do những người đóng góp cho iNaturalist chụp và được dùng theo giấy phép ghi kèm. Mỗi ảnh cũng được ghi công ngay tại nơi nó xuất hiện.',
    source: 'nguồn',
  },
  // \u00a0 is the space French sets before a colon and inside « », which must not break the line.
  fr: {
    title: 'À propos et sources',
    intro:
      'Les «\u00a0simples\u00a0», ce sont les plantes médicinales employées seules, une à la fois, avant qu’on ne les associe en remèdes composés. Ce site s’en tient à cette idée\u00a0: une page par plante ou par champignon, qui dit sans détour à quoi il sert, ce qu’il contient, à quel point on est sûr qu’il agit, et où il pousse.',
    evidenceTitle: 'Jusqu’où peut-on se fier à un usage\u00a0?',
    evidenceLead: 'Chaque usage médicinal porte l’une de ces trois marques.',
    evidenceNote:
      'Ces marques résument, sous la responsabilité de la rédaction, des revues publiées\u00a0; elles ne les remplacent pas. Une plante appuyée par de bons essais peut malgré tout ne pas vous convenir, et «\u00a0traditionnel\u00a0» ne veut pas dire sans danger.',
    sourcesTitle: 'D’où viennent les informations',
    sources: [
      <>
        <strong>Les usages, les composés et les précautions</strong> sont rédigés pour ce site à
        partir d’ouvrages de pharmacognosie, de monographies de plantes médicinales et de revues
        publiées. Ils doivent être relus par un herboriste ou un pharmacien qualifié avant que
        l’on s’appuie sur ce site.
      </>,
      <>
        <strong>Les observations proches et les saisons</strong> sont lues en direct sur {inat}, où
        des bénévoles saisissent et confirment ce qu’ils voient. Plus d’observations, c’est
        davantage de gens qui regardent, pas seulement davantage de plantes.
      </>,
      <>
        <strong>Les cartes de répartition mondiale</strong> sont tracées à partir des données
        détenues par {gbif}, le Système mondial d’information sur la biodiversité.
      </>,
      <>
        <strong>Les dessins de structures et les formules</strong> viennent de {pubchem}.
      </>,
      <>
        <strong>La recherche de lieu</strong> utilise le géocodeur d’Open-Meteo, et le fond de
        carte est © les contributeurs d’OpenStreetMap.
      </>,
    ],
    refreshed: (date) => `Dernière mise à jour des données de référence\u00a0: ${date}.`,
    locationTitle: 'Votre position',
    location:
      'La position est facultative. Si vous en indiquez une, elle est arrondie à 1 km environ et envoyée à iNaturalist pour compter les observations autour de ce point. Elle n’est conservée que dans ce navigateur, et «\u00a0Oublier ma position\u00a0» l’efface.',
    gatherTitle: 'Cueillir de façon responsable',
    gather: [
      'Identifiez chaque spécimen, à chaque fois. Plusieurs espèces présentées ici ont des sosies mortels.',
      'Avant de cueillir, vérifiez à qui appartient le terrain et ce que la loi locale protège.',
      'Prélevez peu là où l’espèce abonde, et rien là où elle est rare.',
      'Évitez les bords de route, les bordures de champs traités et les sols pollués.',
    ],
    creditsTitle: 'Crédits photo',
    credits:
      'Les photographies sont l’œuvre de contributeurs d’iNaturalist et sont utilisées sous la licence indiquée. Chacune est aussi créditée là où elle apparaît.',
    source: 'source',
  },
};

export function About() {
  const { lang, t, species } = useLang();
  const a = text[lang];
  return (
    <main className="page page-narrow about">
      <h1 className="page-title">{a.title}</h1>

      <p>{a.intro}</p>

      <h2>{a.evidenceTitle}</h2>
      <p>{a.evidenceLead}</p>
      <ul className="about-evidence">
        {(Object.keys(evidenceLabels) as Evidence[]).map((e) => (
          <li key={e}>
            <strong>{t.evidence[e].short}.</strong> {t.evidence[e].long}
          </li>
        ))}
      </ul>
      <p>{a.evidenceNote}</p>

      <h2>{a.sourcesTitle}</h2>
      <ul>
        {a.sources.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <p className="muted">
        {a.refreshed(new Date(referenceDate).toLocaleDateString(t.locale, { dateStyle: 'long' }))}
      </p>

      <h2>{a.locationTitle}</h2>
      <p>{a.location}</p>

      <h2>{a.gatherTitle}</h2>
      <ul>
        {a.gather.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>{a.creditsTitle}</h2>
      <p>{a.credits}</p>
      <ul className="credits">
        {species.map((s) => (
          <li key={s.slug}>
            <Link to={`/species/${s.slug}`}>{s.commonNames[0]}</Link>
            <ul>
              {photosFor(s.slug).map((p) => (
                <li key={p.medium}>
                  {p.credit.replace(/^\(c\)\s*/i, '© ').replace(/,\s*some rights reserved.*$/i, '')}
                  {p.licence && licenceLabels[p.licence] && `, ${licenceLabels[p.licence]}`}
                  {p.source && (
                    <>
                      {' '}
                      (
                      <a href={p.source} target="_blank" rel="noreferrer">
                        {a.source}
                      </a>
                      )
                    </>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </main>
  );
}
