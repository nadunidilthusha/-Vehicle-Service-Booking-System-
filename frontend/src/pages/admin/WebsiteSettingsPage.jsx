// pages/admin/WebsiteSettingsPage.jsx – edit what customers see on the website
import { useEffect, useState } from "react";
import { useSite } from "../../context/SiteContext";
import { useToast } from "../../context/ToastContext";
import PageHeader from "../../components/admin/PageHeader";
import FormField from "../../components/common/FormField";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Button from "../../components/common/Button";
import Icon from "../../components/common/Icon";
import Loader from "../../components/common/Loader";
import { validateSite } from "../../utils/validators";
import { HERO_DEFAULT_IMAGE, HERO_GALLERY, CUSTOMER_URL } from "../../utils/constants";

export default function WebsiteSettingsPage() {
  const { site, loading, saveSite, resetSite } = useSite();
  const toast = useToast();
  const [form, setForm] = useState(site);
  const [errors, setErrors] = useState({});
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [askReset, setAskReset] = useState(false);

  useEffect(() => { setForm(site); }, [site]);
  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (loading) return <Loader />;

  const update = (patch) => { setForm((f) => ({ ...f, ...patch })); setDirty(true); };
  const on = (k) => (e) => { update({ [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }); setErrors((x) => ({ ...x, [k]: "" })); };
  const uploaded = form.heroImage.startsWith("data:");

  // resize an uploaded photo so it fits in browser storage
  const upload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const sc = Math.min(1, 1600 / img.width), c = document.createElement("canvas");
        c.width = img.width * sc; c.height = img.height * sc;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        update({ heroImage: c.toDataURL("image/jpeg", 0.8) });
      };
      img.onerror = () => toast("That file is not a valid image", "err");
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const save = async () => {
    const errs = validateSite(form);
    setErrors(errs);
    if (Object.keys(errs).length) return toast("Please fix the highlighted fields", "err");
    setSaving(true);
    try { await saveSite(form); setDirty(false); toast("Website updated – changes are live on the customer site"); }
    catch { toast("Could not save – the photo may be too large. Use an image link instead.", "err"); }
    finally { setSaving(false); }
  };
  const reset = async () => { setAskReset(false); await resetSite(); setErrors({}); setDirty(false); toast("Website reset to default"); };

  const img = form.heroImage || HERO_DEFAULT_IMAGE;
  return (
    <>
      <PageHeader title="Edit customer website" subtitle="Change the text, photo and contact details customers see on the website.">
        {dirty && <span className="chip pending">Unsaved changes</span>}
        <Button variant="ghost" onClick={() => setAskReset(true)}>Reset to default</Button>
        <Button icon={<Icon name="check" />} loading={saving} onClick={save}>Save changes</Button>
      </PageHeader>

      <div className="wg">
        <div className="col">
          <section className="card rise"><div className="ch"><h3><Icon name="leaf" /> Brand name</h3></div>
            <div className="cb"><div className="r2">
              <FormField label="First part" id="brandA" value={form.brandA} onChange={on("brandA")} error={errors.brandA} placeholder="Green" />
              <FormField label="Highlighted part (green)" id="brandB" value={form.brandB} onChange={on("brandB")} placeholder="Lane" />
            </div></div></section>

          <section className="card rise"><div className="ch"><h3><Icon name="home" /> Home page hero</h3></div>
            <div className="cb">
              <FormField label="Headline" id="heroTitle" value={form.heroTitle} onChange={on("heroTitle")} error={errors.heroTitle} />
              <FormField label="Highlighted words (green)" id="heroAccent" value={form.heroAccent} onChange={on("heroAccent")} />
              <FormField label="Sub text" id="heroSub" as="textarea" value={form.heroSub} onChange={on("heroSub")} error={errors.heroSub} />
              <FormField label="Button label" id="heroBtn" value={form.heroBtn} onChange={on("heroBtn")} error={errors.heroBtn} />
              <div className={`fld ${errors.heroImage ? "bad" : ""}`}>
                <label htmlFor="heroImage">Hero background photo</label>
                <div className="gal">
                  {HERO_GALLERY.map((u, i) => (
                    <button key={u} type="button" title={`Use photo ${i + 1}`} onClick={() => update({ heroImage: u })}>
                      <img src={u.replace("w=1400", "w=300")} alt="" onError={(e) => e.currentTarget.remove()} />
                    </button>
                  ))}
                </div>
                <input id="heroImage" value={uploaded ? "" : form.heroImage} onChange={on("heroImage")} placeholder="Paste an image link (https://…) or upload below" />
                <div className="err">{errors.heroImage}</div>
                <div className="ua">
                  <label className="btn g sm" htmlFor="hero-up" style={{ margin: 0, cursor: "pointer" }}><Icon name="upload" />Upload photo</label>
                  <input id="hero-up" type="file" accept="image/*" hidden onChange={upload} />
                  <Button type="button" variant="ghost" size="sm" onClick={() => update({ heroImage: "" })}>Use default photo</Button>
                  <small>{uploaded ? "Uploaded photo in use" : ""}</small>
                </div>
              </div>
            </div></section>

          <section className="card rise"><div className="ch"><h3><Icon name="phone" /> Contact details</h3></div>
            <div className="cb">
              <div className="r2">
                <FormField label="Phone" id="phone" value={form.phone} onChange={on("phone")} error={errors.phone} />
                <FormField label="Email" id="email" value={form.email} onChange={on("email")} error={errors.email} />
              </div>
              <FormField label="Address" id="address" value={form.address} onChange={on("address")} error={errors.address} />
              <FormField label="Opening hours" id="hours" value={form.hours} onChange={on("hours")} error={errors.hours} />
            </div></section>

          <section className="card rise"><div className="ch"><h3><Icon name="bell" /> Announcement bar</h3>
            <label className="sw"><input type="checkbox" checked={form.annOn} onChange={on("annOn")} aria-label="Show announcement bar" /><span /></label></div>
            <div className="cb"><p className="sub">Shows a green banner at the top of every customer page.</p>
              <FormField label="Announcement text" id="annText" value={form.annText} onChange={on("annText")} error={errors.annText} />
            </div></section>
        </div>

        <aside className="pvw"><section className="card rise"><div className="ch"><h3>Live preview</h3><a className="lnk" href={CUSTOMER_URL} target="_blank" rel="noreferrer">Open website →</a></div>
          <div className="cb">
            {form.annOn && form.annText && <div className="pa">{form.annText}</div>}
            <div className="ph2" style={{ backgroundImage: `url("${img}")` }}>
              <div className="pn">{form.brandA}<b>{form.brandB}</b></div>
              <div className="pt"><h4>{form.heroTitle} <em>{form.heroAccent}</em></h4><p>{form.heroSub}</p><span>{form.heroBtn} →</span></div>
            </div>
            <ul className="pc">
              <li><Icon name="phone" />{form.phone}</li><li><Icon name="tag" />{form.email}</li>
              <li><Icon name="globe" />{form.address}</li><li><Icon name="clock" />{form.hours}</li>
            </ul>
          </div></section></aside>
      </div>

      <ConfirmDialog open={askReset} danger confirmLabel="Reset" title="Reset website to default?" onCancel={() => setAskReset(false)} onConfirm={reset}
        message="All text, photo and contact changes will be replaced with the original content." />
    </>
  );
}
