import Link from 'next/link';

export const metadata = {
  title: 'Impressum | Cornelius Lipponer',
};

export default function Impressum() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 md:py-24">
      <Link href="/" className="text-primary hover:underline mb-8 inline-block">← Zurück zur Startseite</Link>
      
      <div className="prose prose-invert prose-zinc max-w-none prose-headings:font-display prose-a:text-primary hover:prose-a:text-primary/80">
        <h1>Impressum</h1>
        <p>Angaben gemäß § 5 DDG</p>
        <p>Cornelius Lipponer<br />
            <br />
            Söderblomstraße 21<br />
            72762 Reutlingen <br />
        </p>
        <p> <strong>Vertreten durch: </strong><br />
            Cornelius Lipponer<br />
        </p>
        <p><strong>Kontakt:</strong> <br />
            Telefon: 0176-70036452<br />
            E-Mail: <a href="mailto:impressum@thecrazygerman.de">impressum@thecrazygerman.de</a><br /></p>
        <p><strong>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV:</strong><br />
            Cornelius Lipponer <br />
            Söderblomstraße 21<br />
            72762 Reutlingen <br /></p>
        <p><strong>Verbraucherstreitbeilegung / Universalschlichtungsstelle</strong>
            <br />Wir nehmen nicht an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teil und sind dazu
            auch nicht verpflichtet.
        </p>
        <p><strong>Datenschutzerklärung</strong><br />
            Unter dem folgenden Link finden Sie unsere <Link href="/datenschutz">Datenschutzerklärung</Link>.
        </p>
        <p><strong>Haftungsausschluss: </strong>
            <br /><br /><strong>Haftung für Inhalte</strong><br />
            Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und
            Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1
            DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind
            wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
            überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur
            Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.
            Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung
            möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend
            entfernen.<br /><br /><strong>Haftung für Links</strong><br />
            Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb
            können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist
            stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum
            Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der
            Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete
            Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir
            derartige Links umgehend entfernen.<br /><br /><strong>Urheberrecht</strong><br />
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen
            Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen
            des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und
            Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf
            dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden
            Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam
            werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir
            derartige Inhalte umgehend entfernen.
        </p>
        <p>Impressum von <a href="https://impressum-generator.de" rel="dofollow">Impressum-Generator.de</a>. Powered by <a href="https://www.kanzlei-hasselbach.de/" rel="nofollow">Franziska Hasselbach, Bonn</a>.
        </p>
      </div>
    </main>
  );
}
