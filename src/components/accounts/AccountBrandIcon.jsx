import { useState } from "react"
import { ICON_MAP, getInstitutionLogo } from "../../constants/accountConstants"
import { Wallet } from "lucide-react"

/**
 * AccountBrandIcon — Renders the bank/e-wallet logo when matched by
 * institution/name, falling back to the Lucide icon or Wallet.
 */
export default function AccountBrandIcon({
  icon,
  institution,
  name,
  size = 20,
  strokeWidth = 2.4,
  className = "",
}) {
  const logoSrc = getInstitutionLogo(institution, name)
  const [failedSrc, setFailedSrc] = useState(null)

  if (logoSrc && failedSrc !== logoSrc) {
    return (
      <img
        src={logoSrc}
        alt={institution || name || "Institution logo"}
        onError={() => setFailedSrc(logoSrc)}
        className={`w-full h-full object-cover ${className}`}
        loading="lazy"
      />
    )
  }

  const IconComponent = ICON_MAP[icon] || Wallet
  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      className={className}
    />
  )
}
