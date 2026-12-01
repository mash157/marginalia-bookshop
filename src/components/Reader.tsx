export function Reader() {
  return (
    <div className="reader" id="reader" hidden role="dialog" aria-modal="true" aria-labelledby="ob-title">
      <button className="reader-bg" data-reader-close type="button" aria-label="Close book" />
      <div className="ob">
        <div className="ob-page">
          <div className="ob-text"><p className="ob-ch">Chapter one</p><p className="ob-line" /><p className="ob-more">…</p></div>
          <div className="ob-buy">
            <div><b className="ob-title" id="ob-title" /><span className="ob-author" /></div>
            <div className="ob-formats" role="group" aria-label="Formats" hidden />
            <div className="ob-actions"><span className="ob-price" /><span className="ob-btns"><a className="ob-link" href="#section-shelf">Details &amp; formats</a><button type="button" className="ob-add">Add to bag</button></span></div>
          </div>
        </div>
        <div className="ob-cover"><div className="ob-front"><img alt="" width="600" height="900" /></div><div className="ob-inside"><span className="exlibris">Ex libris<br /><i>Marginalia</i></span></div></div>
      </div>
      <button type="button" className="reader-close" data-reader-close>Close <span aria-hidden="true">×</span></button>
    </div>
  );
}
