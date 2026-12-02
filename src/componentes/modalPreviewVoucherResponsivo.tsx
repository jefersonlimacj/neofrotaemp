import useMediaQuery from "@mui/material/useMediaQuery";
import type { ComponentProps } from "react";
import ModalPreviewVoucher from "./modalPreviewVoucher";
import ModalPreviewVoucherMobile from "./modalPreviewVouchermobile";

type Props = ComponentProps<typeof ModalPreviewVoucher>;

export default function ModalPreviewVoucherResponsivo(props: Props) {
  const mobile = useMediaQuery("(max-width: 760px)");

  return mobile
    ? <ModalPreviewVoucherMobile {...props} />
    : <ModalPreviewVoucher {...props} />;
}
