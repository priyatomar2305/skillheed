
import {
  BookOpen,
  Code2,
  Building2,
  Trophy,
  Users,
  Briefcase,
  ShieldCheck,
} from "lucide-react";

const iconMap = {
  BookOpen,
  Code2,
  Building2,
  Trophy,
  Users,
  Briefcase,
  ShieldCheck,
};

const buttons = [
  {
    label: "Course",
    value: "course",
    icon: "BookOpen",
    link: "/course",
  },
  {
    label: "Practice",
    value: "practice",
    icon: "Code2",
    link: "/Practice",
  },
  {
    label: "Institution",
    value: "institution",
    icon: "Building2",
    link: "/institution",
  },
  {
    label: "Competition",
    value: "competition",
    icon: "Trophy",
    link: "/explore/competition",
  },
  {
    label: "Community",
    value: "community",
    icon: "Users",
    link: "/community-home",
  },
  {
    label: "Job",
    value: "job",
    icon: "Briefcase",
    link: "/private-job",
  },
  {
    label: "Govt Job",
    value: "govtjob",
    icon: "ShieldCheck",
    link: "/govt-job",
  },
];

export default function NotFoundPage() {
  return (
    <div className="min-h-[calc(100dvh-4.8rem)] bg-radial from-sky-500 via-sky-100 to-white flex flex-col items-center justify-center w-full">
      <div className="max-w-xl space-y-6">
        <h2 className="text-lg text-gray-500">Uh-oh! You're off the map...</h2>
        <h1 className="text-4xl font-bold text-gray-700">
          404 — Page Not Found
        </h1>
        <p className="text-gray-600">
          The page you're looking for might have been moved or doesn't exist.
          But don’t worry—we’re here to get you back on track!
        </p>

        {/* Cute UFO graphic */}
        <div className="w-full flex justify-center">
          <img
            src="https://res.cloudinary.com/dkoigiy5u/image/upload/c_crop,w_700,h_400,g_auto/v1744637238/ufo_icgmdn.png"
            alt="UFO illustration"
            className="w-48 md:w-60 drop-shadow-md"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {buttons.map((btn) => {
            const Icon = iconMap[btn.icon];
            return (
              <button
                key={btn.value}
                className="flex items-center gap-2 px-4 py-2 shadow-2xl bg-white rounded-lg hover:bg-gray-200"
                onClick={() => (window.location.href = btn.link)}
              >
                <Icon className="w-5 h-5" />
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
