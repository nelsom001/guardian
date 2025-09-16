import Form from "@/app/components/js/form/form";
import styles from "./styles.module.scss";
import { ContactDetails } from "@/app/components/js/utilities/utilities";

export default function Body() {
  return (
    <div className={styles.main}>
      <Form />
      <ContactDetails />
    </div>
  );
}
