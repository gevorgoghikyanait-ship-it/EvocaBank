import { useMemo, useState } from "react";
import "./CalculatorsSection.css";

function formatNumber(num) {
  return Math.round(Number(num) || 0).toLocaleString("en-US").replace(/,/g, " ");
}

export default function CalculatorsSection() {
  const [activeTab, setActiveTab] = useState("loan"); // "loan" | "deposit"

  // Վարկի հաշվիչի վիճակներ
  const [loanAmount, setLoanAmount] = useState(0);
  const [loanTermMonths, setLoanTermMonths] = useState(1);
  const [annualRate, setAnnualRate] = useState(1);
  const [repaymentType, setRepaymentType] = useState("classical"); // "classical" | "annuity"
  const [loanResult, setLoanResult] = useState(null);

  // Ավանդի հաշվիչի վիճակներ
  const [depositAmount, setDepositAmount] = useState(100000);
  const [depositTermMonths, setDepositTermMonths] = useState(12);
  const [depositRate, setDepositRate] = useState(8);
  const [depositResult, setDepositResult] = useState(null);

  const calculateLoan = (e) => {
    e.preventDefault();
    const P = Number(loanAmount) || 0;
    const n = Math.max(1, Number(loanTermMonths) || 1);
    const rMonthly = (Number(annualRate) || 0) / 100 / 12;

    if (P <= 0) {
      setLoanResult({
        firstPayment: 0,
        lastPayment: 0,
        totalInterest: 0,
        totalPayment: 0,
        isAnnuity: repaymentType === "annuity",
      });
      return;
    }

    if (repaymentType === "annuity") {
      const monthlyPayment =
        rMonthly === 0
          ? P / n
          : (P * (rMonthly * Math.pow(1 + rMonthly, n))) /
            (Math.pow(1 + rMonthly, n) - 1);

      const totalPayment = monthlyPayment * n;
      const totalInterest = totalPayment - P;

      setLoanResult({
        firstPayment: monthlyPayment,
        lastPayment: monthlyPayment,
        totalInterest,
        totalPayment,
        isAnnuity: true,
      });
    } else {
      const principalPart = P / n;
      let totalInterest = 0;
      let firstPayment = 0;
      let lastPayment = 0;

      for (let month = 1; month <= n; month += 1) {
        const remainingPrincipal = P - principalPart * (month - 1);
        const interestPart = remainingPrincipal * rMonthly;
        const payment = principalPart + interestPart;

        totalInterest += interestPart;
        if (month === 1) firstPayment = payment;
        if (month === n) lastPayment = payment;
      }

      setLoanResult({
        firstPayment,
        lastPayment,
        totalInterest,
        totalPayment: P + totalInterest,
        isAnnuity: false,
      });
    }
  };

  const calculateDeposit = (e) => {
    e.preventDefault();
    const P = Number(depositAmount) || 0;
    const months = Math.max(1, Number(depositTermMonths) || 1);
    const rate = (Number(depositRate) || 0) / 100;

    const interest = P * rate * (months / 12);
    setDepositResult({
      interest,
      total: P + interest,
    });
  };

  const loanAmountPercent = useMemo(
    () => Math.min(100, Math.max(0, (loanAmount / 50000000) * 100)),
    [loanAmount]
  );

  const loanTermPercent = useMemo(
    () => Math.min(100, Math.max(0, ((loanTermMonths - 1) / (1200 - 1)) * 100)),
    [loanTermMonths]
  );

  const loanRatePercent = useMemo(
    () => Math.min(100, Math.max(0, ((annualRate - 1) / (36 - 1)) * 100)),
    [annualRate]
  );

  const depositAmountPercent = useMemo(
    () => Math.min(100, Math.max(0, (depositAmount / 50000000) * 100)),
    [depositAmount]
  );

  const depositTermPercent = useMemo(
    () => Math.min(100, Math.max(0, ((depositTermMonths - 1) / (60 - 1)) * 100)),
    [depositTermMonths]
  );

  const depositRatePercent = useMemo(
    () => Math.min(100, Math.max(0, ((depositRate - 1) / (20 - 1)) * 100)),
    [depositRate]
  );

  return (
    <section className="evoca-calc-section" aria-labelledby="evoca-calc-heading">
      <div className="evoca-calc-container">
        <h2 id="evoca-calc-heading" className="evoca-calc-heading">
          Հաշվիչներ
        </h2>

        {/* Վերին ներդիրներ՝ Վարկ / Ավանդ */}
        <div className="evoca-calc-tabs" role="tablist" aria-label="Հաշվիչի տեսակ">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "loan"}
            className={`evoca-calc-tab ${activeTab === "loan" ? "is-active" : ""}`}
            onClick={() => setActiveTab("loan")}
          >
            Վարկ
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "deposit"}
            className={`evoca-calc-tab ${activeTab === "deposit" ? "is-active" : ""}`}
            onClick={() => setActiveTab("deposit")}
          >
            Ավանդ
          </button>
        </div>

        {/* Հիմնական սպիտակ քարտ */}
        {activeTab === "loan" ? (
          <form className="evoca-calc-panel" onSubmit={calculateLoan}>
            <div className="evoca-calc-grid">
              {/* Վարկի գումար */}
              <div className="evoca-calc-field">
                <div className="evoca-calc-box">
                  <label htmlFor="loan-amount-input" className="evoca-calc-label">
                    Վարկի գումար
                  </label>
                  <input
                    id="loan-amount-input"
                    type="number"
                    min={0}
                    max={50000000}
                    step={10000}
                    value={loanAmount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setLoanAmount(Number.isNaN(val) ? 0 : Math.min(50000000, Math.max(0, val)));
                    }}
                    className="evoca-calc-value-input"
                  />
                </div>
                <div className="evoca-calc-slider-wrap">
                  <span
                    className="evoca-calc-pointer"
                    style={{ left: `${loanAmountPercent}%` }}
                    aria-hidden="true"
                  />
                  <input
                    type="range"
                    min={0}
                    max={50000000}
                    step={50000}
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="evoca-calc-range"
                    aria-label="Վարկի գումարի սլայդեր"
                  />
                </div>
                <div className="evoca-calc-bounds">
                  <span>0</span>
                  <span>50000000</span>
                </div>
              </div>

              {/* Ժամկետ */}
              <div className="evoca-calc-field">
                <div className="evoca-calc-box">
                  <label htmlFor="loan-term-input" className="evoca-calc-label">
                    Ժամկետ
                  </label>
                  <div className="evoca-calc-suffix-group">
                    <input
                      id="loan-term-input"
                      type="number"
                      min={1}
                      max={1200}
                      value={loanTermMonths}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setLoanTermMonths(
                          Number.isNaN(val) ? 1 : Math.min(1200, Math.max(1, val))
                        );
                      }}
                      className="evoca-calc-value-input is-compact"
                    />
                    <span className="evoca-calc-suffix">ամիս</span>
                  </div>
                </div>
                <div className="evoca-calc-slider-wrap">
                  <span
                    className="evoca-calc-pointer"
                    style={{ left: `${loanTermPercent}%` }}
                    aria-hidden="true"
                  />
                  <input
                    type="range"
                    min={1}
                    max={1200}
                    value={loanTermMonths}
                    onChange={(e) => setLoanTermMonths(Number(e.target.value))}
                    className="evoca-calc-range"
                    aria-label="Ժամկետի սլայդեր"
                  />
                </div>
                <div className="evoca-calc-bounds">
                  <span>1 ամիս</span>
                  <span>1200 ամիս</span>
                </div>
              </div>

              {/* Տարեկան տոկոսադրույք */}
              <div className="evoca-calc-field">
                <div className="evoca-calc-box">
                  <label htmlFor="loan-rate-input" className="evoca-calc-label">
                    Տարեկան տոկոսադրույք
                  </label>
                  <div className="evoca-calc-suffix-group">
                    <input
                      id="loan-rate-input"
                      type="number"
                      min={1}
                      max={36}
                      step={0.5}
                      value={annualRate}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setAnnualRate(Number.isNaN(val) ? 1 : Math.min(36, Math.max(1, val)));
                      }}
                      className="evoca-calc-value-input is-compact"
                    />
                    <span className="evoca-calc-suffix">%</span>
                  </div>
                </div>
                <div className="evoca-calc-slider-wrap">
                  <span
                    className="evoca-calc-pointer"
                    style={{ left: `${loanRatePercent}%` }}
                    aria-hidden="true"
                  />
                  <input
                    type="range"
                    min={1}
                    max={36}
                    step={0.5}
                    value={annualRate}
                    onChange={(e) => setAnnualRate(Number(e.target.value))}
                    className="evoca-calc-range"
                    aria-label="Տարեկան տոկոսադրույքի սլայդեր"
                  />
                </div>
                <div className="evoca-calc-bounds">
                  <span>1 %</span>
                  <span>36 %</span>
                </div>
              </div>

              {/* Մարման ձև */}
              <div className="evoca-calc-repayment">
                <span className="evoca-calc-repayment-title">Մարման ձև</span>
                <div className="evoca-calc-radio-row">
                  <label className="evoca-calc-radio-label">
                    <input
                      type="radio"
                      name="repaymentType"
                      value="classical"
                      checked={repaymentType === "classical"}
                      onChange={() => setRepaymentType("classical")}
                      className="evoca-calc-radio-input"
                    />
                    <span className="evoca-calc-radio-custom" aria-hidden="true" />
                    <span>Հասարակաձև</span>
                  </label>

                  <label className="evoca-calc-radio-label">
                    <input
                      type="radio"
                      name="repaymentType"
                      value="annuity"
                      checked={repaymentType === "annuity"}
                      onChange={() => setRepaymentType("annuity")}
                      className="evoca-calc-radio-input"
                    />
                    <span className="evoca-calc-radio-custom" aria-hidden="true" />
                    <span>Անուիտետ</span>
                  </label>
                </div>
              </div>
            </div>

            {loanResult ? (
              <div className="evoca-calc-result-box" aria-live="polite">
                <div>
                  <span className="evoca-calc-result-label">
                    {loanResult.isAnnuity ? "Ամսական վճար" : "Առաջին ամսվա վճար"}
                  </span>
                  <strong className="evoca-calc-result-val">
                    {formatNumber(loanResult.firstPayment)} AMD
                  </strong>
                </div>
                {!loanResult.isAnnuity ? (
                  <div>
                    <span className="evoca-calc-result-label">Վերջին ամսվա վճար</span>
                    <strong className="evoca-calc-result-val">
                      {formatNumber(loanResult.lastPayment)} AMD
                    </strong>
                  </div>
                ) : null}
                <div>
                  <span className="evoca-calc-result-label">Ընդհանուր տոկոսագումար</span>
                  <strong className="evoca-calc-result-val">
                    {formatNumber(loanResult.totalInterest)} AMD
                  </strong>
                </div>
                <div>
                  <span className="evoca-calc-result-label">Ընդհանուր վճարման գումար</span>
                  <strong className="evoca-calc-result-val">
                    {formatNumber(loanResult.totalPayment)} AMD
                  </strong>
                </div>
              </div>
            ) : null}

            <div className="evoca-calc-footer">
              <p className="evoca-calc-disclaimer">
                Բոլոր հաշվարկները կրում են մոտավոր բնույթ և չեն հանդիսանում հրապարակային առաջարկ:
              </p>
              <button type="submit" className="evoca-calc-submit-btn">
                Հաշվել
              </button>
            </div>
          </form>
        ) : (
          <form className="evoca-calc-panel" onSubmit={calculateDeposit}>
            <div className="evoca-calc-grid">
              {/* Ավանդի գումար */}
              <div className="evoca-calc-field">
                <div className="evoca-calc-box">
                  <label htmlFor="deposit-amount-input" className="evoca-calc-label">
                    Ավանդի գումար
                  </label>
                  <input
                    id="deposit-amount-input"
                    type="number"
                    min={0}
                    max={50000000}
                    step={50000}
                    value={depositAmount}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setDepositAmount(
                        Number.isNaN(val) ? 0 : Math.min(50000000, Math.max(0, val))
                      );
                    }}
                    className="evoca-calc-value-input"
                  />
                </div>
                <div className="evoca-calc-slider-wrap">
                  <span
                    className="evoca-calc-pointer"
                    style={{ left: `${depositAmountPercent}%` }}
                    aria-hidden="true"
                  />
                  <input
                    type="range"
                    min={0}
                    max={50000000}
                    step={50000}
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(Number(e.target.value))}
                    className="evoca-calc-range"
                    aria-label="Ավանդի գումարի սլայդեր"
                  />
                </div>
                <div className="evoca-calc-bounds">
                  <span>0</span>
                  <span>50000000</span>
                </div>
              </div>

              {/* Ժամկետ */}
              <div className="evoca-calc-field">
                <div className="evoca-calc-box">
                  <label htmlFor="deposit-term-input" className="evoca-calc-label">
                    Ժամկետ
                  </label>
                  <div className="evoca-calc-suffix-group">
                    <input
                      id="deposit-term-input"
                      type="number"
                      min={1}
                      max={60}
                      value={depositTermMonths}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setDepositTermMonths(
                          Number.isNaN(val) ? 1 : Math.min(60, Math.max(1, val))
                        );
                      }}
                      className="evoca-calc-value-input is-compact"
                    />
                    <span className="evoca-calc-suffix">ամիս</span>
                  </div>
                </div>
                <div className="evoca-calc-slider-wrap">
                  <span
                    className="evoca-calc-pointer"
                    style={{ left: `${depositTermPercent}%` }}
                    aria-hidden="true"
                  />
                  <input
                    type="range"
                    min={1}
                    max={60}
                    value={depositTermMonths}
                    onChange={(e) => setDepositTermMonths(Number(e.target.value))}
                    className="evoca-calc-range"
                    aria-label="Ավանդի ժամկետի սլայդեր"
                  />
                </div>
                <div className="evoca-calc-bounds">
                  <span>1 ամիս</span>
                  <span>60 ամիս</span>
                </div>
              </div>

              {/* Տարեկան տոկոսադրույք */}
              <div className="evoca-calc-field">
                <div className="evoca-calc-box">
                  <label htmlFor="deposit-rate-input" className="evoca-calc-label">
                    Տարեկան տոկոսադրույք
                  </label>
                  <div className="evoca-calc-suffix-group">
                    <input
                      id="deposit-rate-input"
                      type="number"
                      min={1}
                      max={20}
                      step={0.5}
                      value={depositRate}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setDepositRate(Number.isNaN(val) ? 1 : Math.min(20, Math.max(1, val)));
                      }}
                      className="evoca-calc-value-input is-compact"
                    />
                    <span className="evoca-calc-suffix">%</span>
                  </div>
                </div>
                <div className="evoca-calc-slider-wrap">
                  <span
                    className="evoca-calc-pointer"
                    style={{ left: `${depositRatePercent}%` }}
                    aria-hidden="true"
                  />
                  <input
                    type="range"
                    min={1}
                    max={20}
                    step={0.5}
                    value={depositRate}
                    onChange={(e) => setDepositRate(Number(e.target.value))}
                    className="evoca-calc-range"
                    aria-label="Ավանդի տոկոսադրույքի սլայդեր"
                  />
                </div>
                <div className="evoca-calc-bounds">
                  <span>1 %</span>
                  <span>20 %</span>
                </div>
              </div>
            </div>

            {depositResult ? (
              <div className="evoca-calc-result-box" aria-live="polite">
                <div>
                  <span className="evoca-calc-result-label">Կուտակվող տոկոսագումար</span>
                  <strong className="evoca-calc-result-val">
                    {formatNumber(depositResult.interest)} AMD
                  </strong>
                </div>
                <div>
                  <span className="evoca-calc-result-label">Ընդհանուր գումար ժամկետի վերջում</span>
                  <strong className="evoca-calc-result-val">
                    {formatNumber(depositResult.total)} AMD
                  </strong>
                </div>
              </div>
            ) : null}

            <div className="evoca-calc-footer">
              <p className="evoca-calc-disclaimer">
                Բոլոր հաշվարկները կրում են մոտավոր բնույթ և չեն հանդիսանում հրապարակային առաջարկ:
              </p>
              <button type="submit" className="evoca-calc-submit-btn">
                Հաշվել
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}