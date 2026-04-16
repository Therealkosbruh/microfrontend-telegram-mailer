import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import MailerForm from "./MailerForm";

const queryClient = new QueryClient();

type Props = {
  mainColor: string;
  siteName: string;
  isDark?: boolean;
  bgColor?: string;
};

function MailerFormWidget(props: Props) {
  return (
    <QueryClientProvider client={queryClient}>
      <MailerForm {...props} />
    </QueryClientProvider>
  );
}

export default MailerFormWidget;
