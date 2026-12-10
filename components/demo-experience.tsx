"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, CalendarDays, Minus, Plus, ShoppingBag, X } from "lucide-react";
import "./demo-experience.css";

type Industry = "restaurant" | "retail";
type Item = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  detail: string;
  image?: string;
  imageAlt?: string;
  tone?: string;
  options?: { colours: string[]; sizes: string[] };
};

const restaurantItems: Item[] = [
  { id: "carrots", name: "Ember carrots", category: "Small plates", price: 1400, description: "Whipped feta, toasted seeds, maple vinegar", detail: "Fire-roasted carrots over whipped feta with a bright maple vinegar dressing. Vegetarian. Example ingredients include milk and seeds." },
  { id: "bread", name: "Warm sourdough", category: "Small plates", price: 800, description: "Cultured butter, smoked sea salt", detail: "Thick-cut sourdough warmed on the grill and served with cultured butter. Vegetarian. Example ingredients include wheat and milk." },
  { id: "chicken", name: "Wood-fired chicken", category: "From the hearth", price: 3400, description: "Herb salsa, roasted lemon, pan jus", detail: "Chicken roasted over hardwood, finished with an herb salsa and charred lemon. Served with a spoonful of pan jus." },
  { id: "mushrooms", name: "Hearth-roasted mushrooms", category: "From the hearth", price: 2800, description: "White bean purée, brown butter, crisp herbs", detail: "A mix of mushrooms roasted until golden, over warm white beans with brown butter and herbs. Vegetarian. Example ingredients include milk." },
  { id: "pudding", name: "Maple date pudding", category: "To finish", price: 1200, description: "Warm toffee sauce, crème fraîche", detail: "A small warm date pudding with maple toffee and a spoonful of crème fraîche. Example ingredients include wheat, egg and milk." },
  { id: "spritz", name: "Juniper spritz", category: "To finish", price: 1000, description: "Juniper, lemon, and sparkling water", detail: "A refreshing alcohol-free spritz with a little pine aroma and plenty of citrus." },
];
const restaurantCategories = ["Full menu", "Small plates", "From the hearth", "To finish"];

const retailItems: Item[] = [
  { id: "chore", name: "The Chore Jacket", category: "Outerwear", price: 14800, description: "Midweight cotton twill", detail: "An easy, straight fit with deep patch pockets and room for a sweater. Size down for a closer fit.", image: "/demos/sable-jacket.webp", imageAlt: "Ink cotton chore jacket with three patch pockets", tone: "chore", options: { colours: ["Ink", "Stone"], sizes: ["XS", "S", "M", "L", "XL"] } },
  { id: "cap", name: "The Field Cap", category: "Accessories", price: 3800, description: "Cotton canvas with an adjustable strap", detail: "An everyday six-panel cap with a soft brim and an adjustable back strap.", image: "/demos/sable-cap.webp", imageAlt: "Six-panel ink canvas cap", tone: "cap", options: { colours: ["Ink", "Stone"], sizes: ["One size"] } },
  { id: "carry", name: "The Carry Tote", category: "Accessories", price: 5600, description: "Heavy canvas, reinforced handles", detail: "An open-top carryall with comfortable shoulder straps and an inside slip pocket for small things.", image: "/demos/sable-tote.webp", imageAlt: "Natural canvas tote with reinforced handles", tone: "tote", options: { colours: ["Stone", "Ink"], sizes: ["One size"] } },
];
const retailCategories = ["All pieces", "Outerwear", "Accessories"];
const currency = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", currencyDisplay: "narrowSymbol" });
const money = (cents: number) => currency.format(cents / 100);

type BagLine = { key: string; item: Item; colour: string; size: string; quantity: number };
type Panel = { kind: "detail"; item: Item } | { kind: "bag" | "reservation" | "checkout" };

function Categories({ all, selected, setCategory, label }: { all: string[]; selected: string; setCategory: (category: string) => void; label: string }) {
  return <div className="xd-filters" role="group" aria-label={label}>
    {all.map((category) => <button key={category} type="button" aria-pressed={selected === category} onClick={() => setCategory(category)}>{category}</button>)}
  </div>;
}

type ShopProps = {
  selected: string;
  setCategory: (category: string) => void;
  openDetail: (item: Item) => void;
  openBag: () => void;
  count: number;
};

function Restaurant({ selected, setCategory, openDetail, openBag, count, reserve }: ShopProps & { reserve: () => void }) {
  const menu = restaurantItems.filter((item) => selected === restaurantCategories[0] || item.category === selected);
  return <>
    <div className="xd-restaurant-nav">
      <a href="#juniper-top" className="xd-restaurant-mark">Juniper &amp; Ash</a>
      <nav aria-label="Juniper and Ash"><a href="#juniper-menu">Menu</a><a href="#juniper-table">Reservations</a></nav>
      <button type="button" className="xd-bag" aria-label={'Sample order, ' + count + ' items'} onClick={openBag}><ShoppingBag size={17} aria-hidden="true" /><span>Order</span> {count}</button>
    </div>
    <section className="xd-restaurant-hero" id="juniper-top">
      <Image src="/demos/juniper-room.webp" fill preload unoptimized sizes="100vw" alt="" />
      <div className="xd-restaurant-hero-copy">
        <p>Wood-fired neighbourhood dining</p>
        <h1>Juniper <span>&amp; Ash</span></h1>
        <p className="xd-restaurant-description">Seasonal plates from the hearth. A good table to come back to.</p>
        <div className="xd-hero-actions"><button type="button" onClick={reserve} className="xd-primary">Explore a reservation</button><a href="#juniper-menu" className="xd-inline">View the menu <ArrowDown size={16} aria-hidden="true" /></a></div>
      </div>
    </section>
    <section className="xd-restaurant-menu xd-wrap" id="juniper-menu" aria-labelledby="juniper-menu-heading">
      <div className="xd-menu-text">
        <h2 id="juniper-menu-heading">From the hearth</h2>
        <p className="xd-intro">Browse the sample dinner menu. Open a dish to see what goes into it and try adding it to your order.</p>
        <Categories all={restaurantCategories} selected={selected} setCategory={setCategory} label="Menu categories" />
        <ul className="xd-menu-list">
          {menu.map((item) => <li key={item.id}><button type="button" onClick={() => openDetail(item)} className="xd-menu-item">
            <span><strong>{item.name}</strong><span className="xd-menu-description">{item.description}</span></span>
            <span className="xd-menu-price">{money(item.price)}<Plus size={16} aria-hidden="true" /></span>
          </button></li>)}
        </ul>
      </div>
      <figure className="xd-dish-photo">
        <div><Image src="/demos/juniper-plate.webp" fill sizes="(max-width: 720px) 92vw, 42vw" alt="A rustic plated dish with deep warm colours and a scattering of herbs" /></div>
        <figcaption>Dinner at Juniper &amp; Ash</figcaption>
      </figure>
    </section>
    <section className="xd-table" id="juniper-table" aria-labelledby="juniper-table-heading">
      <div className="xd-wrap xd-table-inner">
        <CalendarDays size={31} strokeWidth={1.4} aria-hidden="true" />
        <div><h2 id="juniper-table-heading">A table for the evening</h2><p>Choose a sample sitting and party size. This is a fictional restaurant and a table won&apos;t be held.</p></div>
        <button type="button" onClick={reserve} className="xd-primary">Explore a reservation</button>
      </div>
    </section>
  </>;
}

function Retail({ selected, setCategory, openDetail, openBag, count }: ShopProps) {
  const products = retailItems.filter((item) => selected === retailCategories[0] || item.category === selected);
  return <>
    <div className="xd-retail-nav">
      <a href="#sable-top" className="xd-retail-mark">SABLE FIELD</a>
      <nav aria-label="Sable Field"><a href="#sable-shop">Shop the collection</a><a href="#sable-fit">Fit &amp; fabrics</a></nav>
      <button type="button" className="xd-bag" aria-label={'Shopping bag, ' + count + ' items'} onClick={openBag}><ShoppingBag size={17} aria-hidden="true" /><span>Bag</span> {count}</button>
    </div>
    <section className="xd-retail-hero" id="sable-top">
      <div className="xd-retail-cover"><Image src="/demos/sable-field.webp" fill preload unoptimized sizes="(max-width: 720px) 100vw, 60vw" alt="Indigo workwear and natural cotton layers in the Sable Field lookbook" /></div>
      <div className="xd-retail-hero-copy">
        <h1>Sable <span>Field</span></h1>
        <p>Everyday workwear in cotton, twill, and canvas.</p>
        <a className="xd-primary" href="#sable-shop">Shop the collection <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </section>
    <section className="xd-pieces xd-wrap" id="sable-shop" aria-labelledby="sable-shop-heading">
      <div className="xd-pieces-heading"><h2 id="sable-shop-heading">The field collection</h2><Categories all={retailCategories} selected={selected} setCategory={setCategory} label="Product categories" /></div>
      <ul className="xd-products">
        {products.map((item) => <li key={item.id}>
          <button className="xd-product" type="button" onClick={() => openDetail(item)}>
            <span className={'xd-product-img xd-product-' + item.tone}><Image src={item.image!} fill sizes="(max-width: 560px) 50vw, (max-width: 850px) 50vw, 31vw" alt={item.imageAlt ?? ""} /></span>
            <span className="xd-product-caption"><strong>{item.name}</strong><span>{money(item.price)}</span></span>
            <span className="xd-product-description">{item.description}</span>
          </button>
        </li>)}
      </ul>
    </section>
    <section className="xd-fit" id="sable-fit" aria-labelledby="sable-fit-heading">
      <div className="xd-wrap"><h2 id="sable-fit-heading">Fit &amp; fabrics</h2><p>Open a piece for fit notes and available sizes. Canvas accessories come in one size, with colour options listed on each piece.</p></div>
    </section>
  </>;
}

export function DemoExperience({ industry, projectHref }: { industry: Industry; projectHref: string }) {
  const isRestaurant = industry === "restaurant";
  const [selected, setCategory] = useState(isRestaurant ? restaurantCategories[0] : retailCategories[0]);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [lines, setLines] = useState<BagLine[]>([]);
  const [colour, setColour] = useState("");
  const [size, setSize] = useState("");
  const [notice, setNotice] = useState("");
  const [reservation, setReservation] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  const subtotal = lines.reduce((total, line) => total + line.quantity * line.item.price, 0);
  const bagTitle = isRestaurant ? "Sample order" : "Shopping bag";
  const heading = panel?.kind === "detail" ? panel.item.name : panel?.kind === "checkout" ? "Example checkout" : panel?.kind === "reservation" ? "Sample reservation" : bagTitle;

  useEffect(() => {
    if (!panel || !dialog.current) return;
    if (!dialog.current.open) dialog.current.showModal();
    title.current?.focus();
  }, [panel]);

  function openDetail(item: Item) {
    setColour(item.options?.colours[0] ?? "");
    setSize(item.options?.sizes[0] ?? "");
    setNotice("");
    setPanel({ kind: "detail", item });
  }

  function add(item: Item) {
    const key = [item.id, colour, size].join("|");
    setLines((previous) => {
      const existing = previous.find((line) => line.key === key);
      return existing
        ? previous.map((line) => line.key === key ? { ...line, quantity: Math.min(20, line.quantity + 1) } : line)
        : [...previous, { key, item, colour, size, quantity: 1 }];
    });
    setNotice(item.name + " added.");
  }

  function changeQuantity(key: string, difference: number) {
    setLines((previous) => previous.map((line) => line.key === key ? { ...line, quantity: Math.min(20, line.quantity + difference) } : line).filter((line) => line.quantity > 0));
  }

  function showReservation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setReservation(String(fields.get("party")) + " guests, " + String(fields.get("time")) + ". Sample table shown.");
  }

  const shop = { selected, setCategory, openDetail, openBag: () => setPanel({ kind: "bag" }), count };
  return <div className={'xd-demo ' + (isRestaurant ? "xd-restaurant" : "xd-retail")} key={industry}>
    {isRestaurant ? <Restaurant {...shop} reserve={() => { setReservation(""); setPanel({ kind: "reservation" }); }} /> : <Retail {...shop} />}
    <dialog ref={dialog} className="xd-dialog" aria-labelledby="xd-dialog-title" onClose={() => setPanel(null)}>
      <div className="xd-dialog-shell">
        <div className="xd-dialog-header"><h2 ref={title} id="xd-dialog-title" tabIndex={-1}>{heading}</h2><button className="xd-icon-button" type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()}><X size={21} aria-hidden="true" /></button></div>
        {panel?.kind === "detail" && <>
          <p className="xd-dialog-price">{money(panel.item.price)} CAD</p><p>{panel.item.detail}</p>
          {panel.item.options && <div className="xd-fields">
            <label>Colour<select value={colour} onChange={(event) => { setColour(event.target.value); setNotice(""); }}>{panel.item.options.colours.map((option) => <option key={option}>{option}</option>)}</select></label>
            <label>Size<select value={size} onChange={(event) => { setSize(event.target.value); setNotice(""); }}>{panel.item.options.sizes.map((option) => <option key={option}>{option}</option>)}</select></label>
          </div>}
          <div className="xd-dialog-actions"><button type="button" className="xd-primary" onClick={() => add(panel.item)}>{isRestaurant ? "Add to sample order" : "Add to bag"}</button><button type="button" className="xd-secondary" onClick={() => setPanel({ kind: "bag" })}>{isRestaurant ? "View sample order" : "View bag"} ({count})</button></div>
          <p className="xd-status" role="status">{notice}</p>
        </>}
        {(panel?.kind === "bag" || panel?.kind === "checkout") && <>
          <p className="xd-boundary">{panel.kind === "checkout" ? "This is where checkout would begin. The demo takes no payments or customer details." : "Demo only. Items are for exploring the ordering experience."}</p>
          {lines.length ? <ul className="xd-line-items">
            {lines.map(({ key, item, colour: chosenColour, size: chosenSize, quantity }) => <li key={key}>
              <div><strong>{item.name}</strong><span>{[chosenColour, chosenSize].filter(Boolean).join(" / ")}</span><span>{money(item.price * quantity)}</span></div>
              {panel.kind === "bag" && <div className="xd-quantity" aria-label={'Quantity for ' + item.name}>
                <button className="xd-icon-button" type="button" aria-label={'Decrease quantity for ' + item.name} onClick={() => changeQuantity(key, -1)}><Minus size={16} aria-hidden="true" /></button>
                <output aria-label={'Quantity of ' + item.name}>{quantity}</output>
                <button className="xd-icon-button" type="button" aria-label={'Increase quantity for ' + item.name} disabled={quantity >= 20} onClick={() => changeQuantity(key, 1)}><Plus size={16} aria-hidden="true" /></button>
                <button className="xd-remove" type="button" aria-label={'Remove ' + item.name} onClick={() => changeQuantity(key, -quantity)}>Remove</button>
              </div>}
            </li>)}
          </ul> : <p className="xd-empty">{isRestaurant ? "Your sample order is empty." : "Your bag is empty."}</p>}
          <p className="xd-subtotal"><span>Subtotal</span><strong>{money(subtotal)} CAD</strong></p>
          <p className="xd-cart-announcer" role="status">{count} {count === 1 ? "item" : "items"}. Subtotal {money(subtotal)} CAD.</p>
          {panel.kind === "bag" && <button className="xd-primary" type="button" disabled={!lines.length} onClick={() => setPanel({ kind: "checkout" })}>View example checkout</button>}
          {panel.kind === "checkout" && <div className="xd-dialog-actions"><Link href={projectHref} className="xd-primary">Build Something Like This for My Business</Link><button className="xd-secondary" type="button" onClick={() => setPanel({ kind: "bag" })}>{isRestaurant ? "Back to order" : "Back to bag"}</button></div>}
        </>}
        {panel?.kind === "reservation" && <>
          <p className="xd-boundary">Try a fictional seating. There&apos;s no booking and no contact information is collected.</p>
          <form className="xd-reservation-form" onSubmit={showReservation}>
            <div className="xd-fields">
              <label>Party size<select name="party"><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select></label>
              <label>Sample sitting<select name="time"><option>Friday at 6:00 p.m.</option><option>Friday at 7:30 p.m.</option><option>Saturday at 6:00 p.m.</option><option>Saturday at 8:00 p.m.</option></select></label>
            </div>
            <button className="xd-primary" type="submit">Preview table</button>
          </form>
          <p className="xd-status" role="status">{reservation}</p>
        </>}
      </div>
    </dialog>
  </div>;
}
