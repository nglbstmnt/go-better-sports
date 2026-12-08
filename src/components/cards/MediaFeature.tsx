/**
 * List item for one media service, with its icon.
 */

import type { MediaFeatureData, MediaIcon } from "@/types";
import { CameraIcon, PhoneIcon, VideoIcon } from "@/components/ui/icons";

/**
 * Maps each icon name used in the data to its icon component.
 */
const icons: Record<MediaIcon, typeof CameraIcon> = {
  camera: CameraIcon,
  video: VideoIcon,
  phone: PhoneIcon,
};

/**
 * Shows a media service with its icon.
 * @param label - Service name.
 * @param icon - Which icon to show: camera, video or phone.
 */
export function MediaFeature({ label, icon }: MediaFeatureData) {
  const IconComponent = icons[icon];

  return (
    <li className="reveal flex items-center gap-3.5 rounded-[14px] border border-ink-line bg-ink-raised px-5 py-[18px]">
      <IconComponent size={28} className="shrink-0 text-accent" />
      <span className="text-base font-semibold">{label}</span>
    </li>
  );
}
