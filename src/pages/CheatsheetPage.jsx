import { Printer } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import Chips from '../components/learn/Chips.jsx';
import { Keys, macNote, OsToggle, useOS } from '../components/learn/Keys.jsx';
import PageHead from '../components/learn/PageHead.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { shortcutSheets, sizeSheets } from '../data/cheats.js';

export default function CheatsheetPage() {
  const [params, setParams] = useSearchParams();
  const [os, setOs] = useOS();
  const tab = params.get('tab') || 'starter';
  const sheet = shortcutSheets.find((item) => item.id === tab);
  const tabs = [...shortcutSheets.map((item) => [item.id, item.name]), ['size', '크기와 파일 형식']];

  return (
    <div className="page-shell cheat-page">
      <PageMeta title="단축키와 크기 한 장 표" description="포토샵, 일러스트, 인디자인, 프리미어, 애프터이펙트 단축키와 자주 쓰는 작업 크기 표" />
      <PageHead title="단축키와 크기 한 장 표" aside={<button type="button" className="btn-primary" onClick={() => window.print()}><Printer className="h-4 w-4" />이 표 인쇄하기</button>}>모니터 옆에 붙여 두고 쓰는 표예요. 한글이 켜져 있으면 단축키가 안 먹으니 한/영 키부터 눌러요.</PageHead>
      <div className="cheat-tools">
        <Chips label="표 고르기" items={tabs} active={sheet ? tab : 'size'} onChange={(value) => setParams({ tab: value }, { replace: true })} />
        {sheet && <OsToggle os={os} onChange={setOs} />}
      </div>
      {sheet ? (
        <section className="cheat-sheet" aria-label={`${sheet.name} 단축키`}>
          <h2>{sheet.name}</h2>
          {os === 'mac' && <p className="now-lead">{macNote}</p>}
          <div className="cheat-columns">
            {sheet.groups.map((group) => (
              <table key={group.title}>
                <caption>{group.title}</caption>
                <tbody>{group.rows.map(([combo, what]) => <tr key={combo + what}><th scope="row"><Keys combo={combo} os={os} /></th><td>{what}</td></tr>)}</tbody>
              </table>
            ))}
          </div>
          <p className="print-mark">채수훈 클래스 툴킷</p>
        </section>
      ) : (
        <section className="cheat-sheet" aria-label="크기와 파일 형식">
          <h2>크기와 파일 형식</h2>
          <div className="size-columns">
            {sizeSheets.map((group) => (
              <table key={group.title}>
                <caption>{group.title}<span>{group.note}</span></caption>
                <tbody>{group.rows.map(([name, size, memo]) => <tr key={name}><th scope="row">{name}</th><td><b>{size}</b><span>{memo}</span></td></tr>)}</tbody>
              </table>
            ))}
          </div>
          <p className="print-mark">채수훈 클래스 툴킷</p>
        </section>
      )}
    </div>
  );
}
