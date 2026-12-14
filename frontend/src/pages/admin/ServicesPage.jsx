// pages/admin/ServicesPage.jsx – add, edit and delete service categories
import { useMemo, useState } from "react";
import useServices from "../../hooks/useServices";
import useBookings from "../../hooks/useBookings";
import { createService, updateService, deleteService } from "../../api/serviceApi";
import { useToast } from "../../context/ToastContext";
import PageHeader from "../../components/admin/PageHeader";
import CategoryForm from "../../components/admin/CategoryForm";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import EmptyState from "../../components/common/EmptyState";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Icon, { serviceIcon } from "../../components/common/Icon";

export default function ServicesPage() {
  const { services, loading, error, reload } = useServices();
  const { bookings } = useBookings();
  const toast = useToast();
  const [q, setQ] = useState("");
  const [form, setForm] = useState(null); // null = closed, {} = add, {…service} = edit
  const [del, setDel] = useState(null);

  const used = useMemo(() => {
    const m = {};
    bookings.forEach((b) => (m[b.serviceType] = (m[b.serviceType] || 0) + 1));
    return m;
  }, [bookings]);

  const shown = services.filter((s) => !q || `${s.name}${s.description}`.toLowerCase().includes(q.toLowerCase()));
  const editing = form && form._id ? form : null;

  const save = async (data) => {
    try {
      if (editing) await updateService(editing._id, data); else await createService(data);
      toast(editing ? "Category updated" : "Category added");
      setForm(null);
      reload();
    } catch (e) { toast(e.message || "Could not save", "err"); }
  };
  const remove = async () => {
    const s = del; setDel(null);
    try { await deleteService(s._id); toast("Category deleted"); reload(); }
    catch (e) { toast(e.message || "Could not delete", "err"); }
  };

  return (
    <>
      <PageHeader title="Service categories" subtitle="Manage the services customers can choose when booking.">
        <Button icon={<Icon name="plus" />} onClick={() => setForm({})}>Add category</Button>
      </PageHeader>

      <div className="tool2">
        <div className="sf"><Icon name="search" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search categories" aria-label="Search categories" /></div>
      </div>

      {loading ? <Loader /> : error ? <EmptyState icon="x" title="Could not load categories" text={error} /> : (
        <div className="sg">
          {shown.length ? shown.map((s, i) => (
            <article key={s._id} className="card sc rise" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="sh">
                <span className="si c1"><Icon name={serviceIcon(s.name)} /></span>
                <div className="sa">
                  <button className="xb" title="Edit" aria-label={`Edit ${s.name}`} onClick={() => setForm(s)}><Icon name="edit" /></button>
                  <button className="xb del" title="Delete" aria-label={`Delete ${s.name}`} onClick={() => setDel(s)}><Icon name="trash" /></button>
                </div>
              </div>
              <h3>{s.name}</h3>
              <p>{s.description || "No description"}</p>
              <div className="sm">
                <span><Icon name="clock" />{s.duration || "—"}</span>
                <span><Icon name="list" />{used[s.name] || 0} bookings</span>
              </div>
            </article>
          )) : <div className="card" style={{ gridColumn: "1/-1" }}><EmptyState icon="wrench" title="No categories found" text="Add a new category to get started." /></div>}
        </div>
      )}

      {form && (
        <CategoryForm key={form._id || "new"} open initial={editing} onCancel={() => setForm(null)} onSubmit={save}
          existingNames={services.filter((s) => s._id !== editing?._id).map((s) => s.name)} />
      )}
      <ConfirmDialog open={!!del} danger confirmLabel="Delete" title="Delete category?" onCancel={() => setDel(null)} onConfirm={remove}
        message={<><b>{del?.name}</b> will no longer appear in the booking form.{del && used[del.name] ? ` Existing bookings (${used[del.name]}) keep this service name.` : ""}</>} />
    </>
  );
}
