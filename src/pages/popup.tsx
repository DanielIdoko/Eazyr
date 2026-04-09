import { useMainStore } from "../store/useMainStore";
import { tailorResume } from "../features/resume/tailorResume";

export default function Popup() {
  const { resume, job, result, setResume, setJob, setResult } = useMainStore();

  const handleTailor = async () => {
    const output = await tailorResume(resume, job);
    setResult(output || "");
  };

  const chromeAPI = (globalThis as any).chrome;

  const getJobFromPage = () => {
    chromeAPI.tabs.query({ active: true, currentWindow: true }, (tabs: any) => {
      chromeAPI.tabs.sendMessage(
        tabs[0].id!,
        { type: "GET_JOB_DESC" },
        (res: any) => {
          if (res?.text) setJob(res.text);
        },
      );
    });
  };

  return (
    <div className="p-4 w-[400px] space-y-3">
      <h1 className="text-lg font-bold">Tailor Resume</h1>

      <textarea
        placeholder="Paste your resume"
        className="w-full h-24 border p-2"
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />

      <textarea
        placeholder="Job description"
        className="w-full h-24 border p-2"
        value={job}
        onChange={(e) => setJob(e.target.value)}
      />

      <button onClick={getJobFromPage} className="bg-gray-200 px-3 py-1">
        Auto-fill Job
      </button>

      <button
        onClick={handleTailor}
        className="bg-black text-white px-3 py-2 w-full"
      >
        Tailor Resume
      </button>

      <textarea className="w-full h-40 border p-2" value={result} readOnly />
    </div>
  );
}
