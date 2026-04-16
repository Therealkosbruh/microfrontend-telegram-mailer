import MailerForm from "@/components/MailerForm/MailerForm";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f9fafb",
      }}
    >
      <MailerForm mainColor="#2563eb" siteName="Demo Site" />
    </div>
  );
}

export default App;
