import { AnimatePresence, motion } from "framer-motion";
import { X, MessageCircle, Check } from "lucide-react";
import type { CatalogPackage } from "../data/woCatalogData";
import { formatIDR } from "../data/woCatalogData";
type Props = {
  item: CatalogPackage | null;
  onClose: () => void;
  onAsk: (item: CatalogPackage) => void;
};
export default function PackageModal({ item, onClose, onAsk }: Props) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label={`Rincian ${item.title}`}
            className="package-modal"
            initial={{ y: 28, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 18, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
          >
            <div className="modal-top">
              <div>
                <span className="eyebrow">SPESIFIKASI PAKET · {item.sku}</span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
              <button
                className="icon-button"
                onClick={onClose}
                aria-label="Tutup rincian"
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-price">
              <span>Investasi mulai dari</span>
              <strong>{formatIDR(item.price)}</strong>
              <span className="mono">{item.pax}</span>
            </div>
            <div className="spec-grid">
              {Object.entries(item.includes).map(([section, lines]) => (
                <div className="spec-block" key={section}>
                  <h3>{section}</h3>
                  <ul>
                    {lines.map((line) => (
                      <li key={line}>
                        <Check size={14} />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="terms-grid">
              <div>
                <h3>Ketentuan</h3>
                <ul>
                  {item.terms.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Bonus Mahligai</h3>
                <ul>
                  {item.bonuses.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="modal-actions">
              <button className="button button-outline" onClick={onClose}>
                Kembali ke katalog
              </button>
              <button
                className="button button-dark"
                onClick={() => onAsk(item)}
              >
                <MessageCircle size={16} /> Konsultasikan paket
              </button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
