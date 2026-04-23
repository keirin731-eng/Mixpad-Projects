import { siteContent } from "@/content/site";

type Row = { label: string; value: string };

export default function Registration() {
  const { registration } = siteContent;

  const rows: Row[] = [
    { label: "事業所の名称", value: registration.businessName },
    { label: "事業所の所在地", value: registration.address },
    {
      label: "登録に係る第一種動物取扱業の種別",
      value: registration.category,
    },
    {
      label: `${registration.issuedBy}登録番号`,
      value: registration.registrationNumber,
    },
    { label: "登録年月日", value: registration.registeredOn },
    { label: "有効期限の末日", value: registration.validUntil },
    { label: "動物取扱責任者の氏名", value: registration.responsiblePerson },
  ];

  return (
    <section
      id="registration"
      className="bg-[color:var(--color-sky-soft)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="font-serif-en text-xs uppercase tracking-[0.4em] text-[color:var(--color-accent)]">
            Legal Notice
          </p>
          <h2 className="mt-3 font-serif-en text-2xl font-light tracking-[0.2em] text-slate-800 sm:text-3xl">
            第一種動物取扱業 登録情報
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            動物の愛護及び管理に関する法律に基づき、以下の登録情報を掲載しています。
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-sm border border-[color:var(--color-sky-mid)] bg-white shadow-sm">
          <dl className="divide-y divide-[color:var(--color-sky-mid)]">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6 sm:px-8 sm:py-5"
              >
                <dt className="text-xs font-medium tracking-wider text-[color:var(--color-ink-soft)] sm:text-sm">
                  {row.label}
                </dt>
                <dd className="text-sm text-slate-800 sm:text-base">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
