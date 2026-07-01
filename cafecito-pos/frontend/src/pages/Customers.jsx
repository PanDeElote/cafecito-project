import CustomerList from "../components/CustomerList/CustomerList";
//import "./Customers.css";

export default function Customers() {
  return (
    <main className="customers-page">
      <CustomerList
        title="Customers"
        limit={20}
      />
    </main>
  );
}