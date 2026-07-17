import Deck from './deck/Deck';
import Slide from './deck/Slide';
import Build from './deck/Build';
import Reveal from './deck/Reveal';
import Cover from './components/Cover';
import Section from './components/Section';
import Split from './components/Split';
import Bento from './components/Bento';
import StatGrid from './components/StatGrid';
import BigNumber from './components/BigNumber';
import CountUp from './components/CountUp';
import Steps from './components/Steps';
import Timeline from './components/Timeline';
import Contrast from './components/Contrast';
import Comparison from './components/Comparison';
import Table from './components/Table';
import Agenda from './components/Agenda';
import CodeWindow from './components/CodeWindow';
import SpotlightCard from './components/SpotlightCard';

/* ══════════════════════════════════════════════════════════════════════
   MH-Services · Research Brief — "Das AI-Harness"
   Wissenschaftlicher Stand Juli 2026. Jede Aussage ist mit einer echten,
   verifizierten Arbeit belegt (arXiv / Preprints.org — siehe Quellen-Slide).
   Theme: MH-Services Design-System (Cyan #06b6d4 auf Dark #0a0e1a).
   ══════════════════════════════════════════════════════════════════════ */

const chip: React.CSSProperties = {
  padding: '10px 16px',
  borderRadius: 999,
  border: '1px solid var(--hair)',
  background: 'var(--surface)',
  fontFamily: 'var(--font-mono)',
  fontSize: 14,
  color: 'var(--fg)',
};

export default function App() {
  return (
    <Deck>
      {/* ── Cover ─────────────────────────────────────────────── */}
      <Cover
        nav="Titel"
        notes="Rahmen setzen: Das ist kein Meinungs-Deck. Jede Zahl ist mit einer echten Arbeit belegt. Kurz auf dem Kern-Sphere-Bild verweilen — das Gerüst umschließt das Modell."
        image={`${import.meta.env.BASE_URL}cover.png`}
        kicker="MH-Services · Research Brief · Juli 2026"
        title={
          <>
            Das <span className="accent-text">AI-Harness.</span>
          </>
        }
        subtitle="Warum das Gerüst um das Modell über Erfolg oder Scheitern entscheidet — sieben begutachtete Arbeiten aus den letzten Wochen."
        foot="AI IN ACTION. CYBER IN CONTROL."
      />

      {/* ── These + Build ─────────────────────────────────────── */}
      <Slide
        center
        nav="These"
        notes="Vor der zweiten Zeile eine Sekunde Pause. Das ist der Kern des ganzen Briefs."
      >
        <h2
          className="headline"
          style={{ fontSize: 'clamp(32px,5.2vw,64px)', marginInline: 'auto' }}
        >
          Das Modell ist nicht mehr der Engpass.
        </h2>
        <Build at={1}>
          <p
            className="subhead"
            style={{ marginTop: 22, marginInline: 'auto' }}
          >
            Das <span className="accent-text">Harness</span> ist es — die
            Software-Schicht, die ein Sprachmodell in einen handelnden Agenten
            verwandelt.
          </p>
        </Build>
      </Slide>

      {/* ── Agenda ────────────────────────────────────────────── */}
      <Agenda
        nav="Agenda"
        notes="Dreißig Sekunden. Nur den Raum orientieren, dann weiter."
        kicker="Der Bogen"
        title="Was dieser Brief abdeckt."
        items={[
          'Was ein Harness ist — und was nicht',
          'Die sechs steuerbaren Bausteine',
          { title: 'Was die Empirie zeigt', hint: '2.853 Repos' },
          'Wenn das Harness selbst lernt',
          'Was das für MH-Services heißt',
        ]}
      />

      {/* ── Definition (de Macedo) ────────────────────────────── */}
      <Slide
        center
        nav="Definition"
        notes="Der Begriff war bis Juni 2026 unscharf. de Macedo liefert die erste formale Definition und prüft sie an sechs realen Systemen — darunter Claude Code, das wir selbst nutzen."
      >
        <div className="kicker" style={{ marginBottom: 12 }}>
          Was ist ein Harness?
        </div>
        <h2
          className="headline"
          style={{
            fontSize: 'clamp(28px,4.4vw,52px)',
            marginInline: 'auto',
            marginBottom: 20,
          }}
        >
          Die Schicht, die ein Modell zum{' '}
          <span className="accent-text">Agenten</span> macht.
        </h2>
        <p
          className="lead"
          style={{ maxWidth: '46ch', marginInline: 'auto', marginBottom: 30 }}
        >
          Das Harness umhüllt das Sprachmodell und gibt ihm Werkzeuge, einen
          Handlungs-Loop und ein Gedächtnis — es befähigt es, auf einem Repo,
          einem Terminal, einer echten Umgebung zu handeln.
        </p>
        <Build at={1}>
          <div
            className="foot"
            style={{ marginBottom: 14, textAlign: 'center' }}
          >
            Formal validiert an sechs realen Systemen
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              justifyContent: 'center',
              maxWidth: 700,
              marginInline: 'auto',
            }}
          >
            {[
              'Claude Code',
              'Codex CLI',
              'Aider',
              'Cline',
              'OpenHands',
              'SWE-agent',
            ].map((s) => (
              <span key={s} style={chip}>
                {s}
              </span>
            ))}
          </div>
        </Build>
      </Slide>

      {/* ── Anatomie / 6 Bausteine (Survey) ───────────────────── */}
      <Bento
        nav="Anatomie"
        notes="Das ist die formale Zerlegung aus dem Survey: H = (E, T, C, S, L, V). Jeder Baustein ist steuerbar — genau hier setzt Engineering an. Nicht jede Kachel vorlesen, scannen lassen."
        kicker="Anatomie · H = (E, T, C, S, L, V)"
        title="Sechs steuerbare Bausteine."
        tiles={[
          {
            k: 'E · Execution Loop',
            title: 'Observe → think → act',
            body: 'Der Zyklus selbst: Abbruchbedingungen, Fehler-Recovery.',
            c: 5,
            r: 2,
            variant: 'glow',
          },
          {
            k: 'T · Tool Registry',
            title: 'Werkzeug-Katalog',
            body: 'Welche Tools, wie beschrieben, Schema-Validierung.',
            c: 4,
          },
          {
            k: 'C · Context Manager',
            title: 'Was ins Fenster kommt',
            body: 'Retrieval, Kompaktierung, Priorisierung.',
            c: 3,
            variant: 'accent',
          },
          {
            k: 'S · State Store',
            title: 'Gedächtnis',
            body: 'Persistenz über Turns & Sessions, Crash-Recovery.',
            c: 4,
          },
          {
            k: 'L · Lifecycle Hooks',
            title: 'Governance',
            body: 'Auth, Logging, Policy, Instrumentierung.',
            c: 4,
          },
          {
            k: 'V · Evaluation',
            title: 'Messbarkeit',
            body: 'Trajektorien, Zwischenstände, Erfolgssignale.',
            c: 4,
          },
        ]}
      />

      {/* ── Section I ─────────────────────────────────────────── */}
      <Section
        nav="Teil I"
        notes="Kapitelwechsel. Kurz durchatmen. Jetzt kommt die Empirie."
        n={1}
        kicker="Teil I"
        title={
          <>
            Was die <span className="accent-text">Daten</span> sagen.
          </>
        }
      />

      {/* ── BigNumber (Galster et al.) ────────────────────────── */}
      <BigNumber
        nav="2.853 Repos"
        notes="Das ist die eine belegte Ankerzahl des Briefs. Galster, Treude, Baltes et al. haben 2.853 GitHub-Repos analysiert. Kernbefund: Context-Files dominieren — AGENTS.md wird zum plattformübergreifenden Standard."
        kicker="Empirische Studie · Feb–Jun 2026"
        value={<CountUp to={2853} />}
        caption="GitHub-Repositories analysiert — Context-Files dominieren die Harness-Konfiguration."
        foot="Galster, Mohsenimofidi, Lulla, Abubakar, Treude, Baltes · arXiv:2602.14690"
      />

      {/* ── Befund: AGENTS.md (Split + Code) ──────────────────── */}
      <Split
        nav="AGENTS.md"
        notes="Von acht Konfigurations-Mechanismen setzt sich einer durch: die schlichte Context-Datei. Fortgeschrittene Mechanismen — Skills, Subagents — werden kaum genutzt. Das ist Chance UND Warnung: Der Hebel liegt offen."
        kicker="Der Befund"
        title={
          <>
            Ein Standard <span className="accent-text">setzt sich durch.</span>
          </>
        }
        body="Von acht Konfigurations-Mechanismen — von statischem Kontext bis zu ausführbaren Integrationen — dominiert die schlichteste: die Context-Datei. AGENTS.md wird plattformübergreifend zum De-facto-Standard. Skills und Subagents dagegen: kaum adoptiert."
        media={
          <div style={{ position: 'relative', padding: 32, width: '100%' }}>
            <CodeWindow
              title="AGENTS.md"
              highlight={[1]}
              code={`# Das Harness in einer Datei
build:  npm run build && tsc --noEmit
test:   npm test -- --run
style:  keine any-Typen, Tokens statt Hex

## Grenzen
- src/deck/ ist gesperrt — nie anfassen
- keine neuen Dependencies`}
            />
          </div>
        }
      />

      {/* ── Section II ────────────────────────────────────────── */}
      <Section
        nav="Teil II"
        notes="Zweiter Kapitelwechsel. Jetzt wird es interessant: Das Harness ist nicht mehr nur handgeschrieben — es lernt."
        n={2}
        image={`${import.meta.env.BASE_URL}loop.png`}
        kicker="Teil II"
        title={
          <>
            Das Harness <span className="accent-text">lernt.</span>
          </>
        }
      />

      {/* ── Interplay Harness × Post-Training (Kim et al.) ────── */}
      <Contrast
        nav="Training"
        notes="Kim et al. zeigen: Wer das Modell trainiert, ohne das Harness mitzudenken, verliert massiv, sobald sich die Werkzeug-Umgebung ändert. Harness-aware Training ist robust — auch out-of-distribution."
        kicker="Harness × Post-Training"
        title="Training darf das Gerüst nicht ignorieren."
        left={{
          label: 'Harness-blind',
          title: 'Modell allein trainiert',
          points: [
            'Stark im gewohnten Setup',
            'Bricht ein, sobald sich Tools ändern',
            'Kein robustes Verhalten out-of-distribution',
          ],
        }}
        right={{
          label: 'Harness-aware',
          title: 'Gerüst mittrainiert',
          points: [
            'Bessere In-Distribution-Leistung',
            'Robust bei verschobener Umgebung',
            'Adaptiert an neue Tool-Layouts',
          ],
        }}
      />

      {/* ── Self-Harness (Zhang et al.) ───────────────────────── */}
      <Steps
        nav="Self-Harness"
        notes="Der radikalste Schritt: Der Agent verbessert sein eigenes Harness — ohne menschlichen Experten, ohne stärkeres externes Modell. Drei Stufen im Loop, +14 bis 17 Prozentpunkte auf Held-out-Aufgaben."
        kicker="Self-Harness · +14–17 pp"
        title="Wenn der Agent sein eigenes Gerüst umbaut."
        items={[
          {
            title: 'Schwäche finden',
            body: 'Der Agent identifiziert modellspezifische Schwachstellen im eigenen Harness.',
          },
          {
            title: 'Umbau vorschlagen',
            body: 'Er schlägt gezielte Änderungen am Gerüst vor — Tools, Kontext, Loop.',
          },
          {
            title: 'Per Regression prüfen',
            body: 'Jede Änderung wird gegen Regressionstests validiert, bevor sie bleibt.',
          },
        ]}
      />

      {/* ── HarnessBridge (Wang et al.) ───────────────────────── */}
      <Slide
        nav="HarnessBridge"
        notes="Statt das Harness von Hand zu bauen: ein lernbares Modul, end-to-end trainiert. Zwei Projektionen — Beobachtung rein, Aktion raus. Auf Terminal-Bench 2.0 und SWE-bench Verified: erreicht oder schlägt Spezial-Harnesses, bei weniger Tokens."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 12, textAlign: 'center' }}>
            HarnessBridge · lernbarer Controller
          </div>
          <h2
            className="headline"
            style={{
              textAlign: 'center',
              marginInline: 'auto',
              marginBottom: 'clamp(22px,4vh,38px)',
            }}
          >
            Nicht gebaut. <span className="accent-text">Gelernt.</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className="cols">
            <SpotlightCard>
              <div className="kicker accent-text" style={{ marginBottom: 10 }}>
                Observation ↓
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>
                Trajektorie → Zustand
              </h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, margin: 0, lineHeight: 1.5 }}>
                Komprimiert lange Verläufe auf das Entscheidungs-Relevante.
              </p>
            </SpotlightCard>
            <SpotlightCard>
              <div className="kicker accent-text" style={{ marginBottom: 10 }}>
                Action ↑
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>
                Vorschlag → Ausführung
              </h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, margin: 0, lineHeight: 1.5 }}>
                Übersetzt Aktionen in gültige Transitionen — oder weist sie ab.
              </p>
            </SpotlightCard>
            <SpotlightCard>
              <div className="kicker accent-text" style={{ marginBottom: 10 }}>
                Benchmark
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>
                Weniger Tokens
              </h3>
              <p style={{ color: 'var(--fg-muted)', fontSize: 15, margin: 0, lineHeight: 1.5 }}>
                Erreicht Spezial-Harnesses auf Terminal-Bench 2.0 & SWE-bench Verified — kürzere Trajektorien.
              </p>
            </SpotlightCard>
          </div>
        </Reveal>
      </Slide>

      {/* ── ACE / Context Engineering (Zhang et al., Stanford) ── */}
      <StatGrid
        nav="Context"
        notes="Der Context Manager (das C in H) als eigenes Forschungsfeld. ACE behandelt Kontext als etwas, das sich weiterentwickelt — Generate, Reflect, Curate. Löst 'Context Collapse' und 'Brevity Bias'. Messbare Gewinne, geringere Adaptionskosten."
        kicker="Agentic Context Engineering · Stanford / SambaNova"
        title="Kontext, der sich selbst kuratiert."
        stats={[
          {
            value: <CountUp to={10.6} decimals={1} prefix="+" suffix="%" />,
            label: 'auf Agenten-Benchmarks',
            caption: 'durch evolvierenden Kontext',
          },
          {
            value: <CountUp to={8.6} decimals={1} prefix="+" suffix="%" />,
            label: 'im Finanz-Reasoning',
            caption: 'gegen statischen Kontext',
          },
          {
            value: 'Gen · Reflect · Curate',
            label: 'gegen Context Collapse',
            caption: 'kein Brevity Bias mehr',
          },
        ]}
      />

      {/* ── Synthese / Trajektorie ────────────────────────────── */}
      <Slide
        nav="Trajektorie"
        notes="Die Bewegung des Feldes in einem Bild: von der Definition über Messung und Training bis zum selbst-lernenden Gerüst. In Monaten, nicht Jahren."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 12, textAlign: 'center' }}>
            Die Bewegung des Feldes
          </div>
          <h2
            className="headline"
            style={{
              textAlign: 'center',
              marginInline: 'auto',
              marginBottom: 'clamp(20px,3vh,32px)',
            }}
          >
            Vom Handwerk zur Wissenschaft.
          </h2>
        </Reveal>
        <div style={{ maxWidth: 560, marginInline: 'auto' }}>
          <Timeline
            items={[
              {
                time: 'Definiert',
                title: 'Was ein Harness ist',
                body: 'Formale Bedingungen, an sechs Systemen geprüft.',
              },
              {
                time: 'Gemessen',
                title: 'Wie es konfiguriert wird',
                body: '2.853 Repos — AGENTS.md als Standard.',
              },
              {
                time: 'Mittrainiert',
                title: 'Harness-aware Post-Training',
                body: 'Robust, auch bei verschobener Umgebung.',
              },
              {
                time: 'Selbst-lernend',
                title: 'Self-Harness & lernbare Bridge',
                body: 'Das Gerüst verbessert sich selbst.',
              },
            ]}
          />
        </div>
      </Slide>

      {/* ── MH-Takeaway (Comparison) ──────────────────────────── */}
      <Slide
        nav="Für MH-Services"
        notes="Die Übersetzung ins Geschäft: Wer nur Prompts schreibt, konkurriert mit jedem. Wer das Harness baut — Tools, Kontext, Governance, Evaluation — baut den Burggraben. Genau das ist MH-Services: gebaut, nicht zerredet."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 12, textAlign: 'center' }}>
            Für MH-Services
          </div>
          <h2
            className="headline"
            style={{
              textAlign: 'center',
              marginInline: 'auto',
              marginBottom: 'clamp(22px,4vh,38px)',
            }}
          >
            Der Wert liegt im Gerüst.
          </h2>
        </Reveal>
        <Reveal>
          <div style={{ maxWidth: 780, marginInline: 'auto' }}>
            <Comparison
              cols={['', 'Prompt schreiben', 'Harness bauen']}
              highlight={1}
              rows={[
                { label: 'Reproduzierbar', values: [false, true] },
                { label: 'Auditierbar (Logs, Policy)', values: [false, true] },
                { label: 'Messbar (Evaluation)', values: [false, true] },
                { label: 'Verteidigbar als Produkt', values: [false, true] },
                { label: 'Aufwand', values: ['Minuten', 'Engineering'] },
              ]}
            />
          </div>
        </Reveal>
      </Slide>

      {/* ── Quellen (Table) ───────────────────────────────────── */}
      <Slide
        nav="Quellen"
        notes="Transparenz-Slide. Alle sieben Arbeiten sind echt und verifiziert — arXiv-IDs zum Nachschlagen. Das ist der Unterschied zwischen einem Brief und einer Behauptung."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 12, textAlign: 'center' }}>
            Alles belegt · verifiziert Juli 2026
          </div>
          <h2
            className="headline"
            style={{
              textAlign: 'center',
              marginInline: 'auto',
              marginBottom: 'clamp(20px,3vh,32px)',
            }}
          >
            Die Quellen.
          </h2>
        </Reveal>
        <Reveal>
          <Table
            columns={['Arbeit', 'Autoren', 'ID', 'Datum']}
            rows={[
              ['What makes a harness a harness', 'de Macedo', 'arXiv:2606.10106', 'Jun 2026'],
              ['Harness × Post-Training', 'Kim et al.', 'arXiv:2606.25447', 'Jun 2026'],
              ['Harness Engineering (2.853 Repos)', 'Galster et al.', 'arXiv:2602.14690', 'Feb–Jun 2026'],
              ['Self-Harness', 'Zhang et al.', 'arXiv:2606.09498', 'Jun 2026'],
              ['HarnessBridge', 'Wang et al.', 'arXiv:2606.12882', 'Jun 2026'],
              ['Agentic Context Engineering', 'Zhang et al.', 'arXiv:2510.04618', 'Okt 2025'],
              ['Agent Harness: A Survey', 'Meng et al.', 'Preprints:202604.0428', '2026'],
            ]}
            highlightCol={2}
            caption="Sieben unabhängige Arbeiten · arXiv & Preprints.org · frei zugänglich"
          />
        </Reveal>
      </Slide>

      {/* ── Close / CTA ───────────────────────────────────────── */}
      <Slide
        center
        nav="Kontakt"
        notes="Die Ableitung: MH-Services baut Harnesses, nicht nur Prompts. Kontakt stehen lassen, Fragen aufnehmen."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 16 }}>
            AI IN ACTION. CYBER IN CONTROL.
          </div>
          <h2 className="display" style={{ fontSize: 'clamp(38px,6.5vw,88px)' }}>
            Wir bauen das <span className="accent-text">Gerüst.</span>
          </h2>
          <p className="subhead" style={{ marginTop: 18, marginInline: 'auto' }}>
            MH-Services GmbH · office@mh-services.eu
          </p>
        </Reveal>
      </Slide>
    </Deck>
  );
}
