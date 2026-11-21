// import { Task } from "@/state/api";
// import { format } from "date-fns";
// import Image from "next/image";
// import React from "react";

// type Props = {
//   task: Task;
// };

// const TaskCard = ({ task }: Props) => {
//   return (
//     <div className="mb-3 rounded bg-white p-4 shadow dark:bg-dark-secondary dark:text-white">
//       {task.attachments && task.attachments.length > 0 && (
//         <div>
//           <strong>Attachments:</strong>
//           <div className="flex flex-wrap">
//             {task.attachments && task.attachments.length > 0 && (
//               <Image
//                 src={`/${task.attachments[0].fileURL}`}
//                 alt={task.attachments[0].fileName}
//                 width={400}
//                 height={200}
//                 className="rounded-md"
//               />
//             )}
//           </div>
//         </div>
//       )}
//       <p>
//         <strong>ID:</strong> {task.id}
//       </p>
//       <p>
//         <strong>Title:</strong> {task.title}
//       </p>
//       <p>
//         <strong>Description:</strong>{" "}
//         {task.description || "No description provided"}
//       </p>
//       <p>
//         <strong>Status:</strong> {task.status}
//       </p>
//       <p>
//         <strong>Priority:</strong> {task.priority}
//       </p>
//       <p>
//         <strong>Tags:</strong> {task.tags || "No tags"}
//       </p>
//       <p>
//         <strong>Start Date:</strong>{" "}
//         {task.startDate ? format(new Date(task.startDate), "P") : "Not set"}
//       </p>
//       <p>
//         <strong>Due Date:</strong>{" "}
//         {task.dueDate ? format(new Date(task.dueDate), "P") : "Not set"}
//       </p>
//       <p>
//         <strong>Author:</strong>{" "}
//         {task.author ? task.author.username : "Unknown"}
//       </p>
//       <p>
//         <strong>Assignee:</strong>{" "}
//         {task.assignee ? task.assignee.username : "Unassigned"}
//       </p>
//     </div>
//   );
// };

// export default TaskCard;


import { Task } from "@/state/api";
import { format } from "date-fns";
import Image from "next/image";
import React from "react";

type Props = {
  task: Task;
};

const priorityStyle = (priority?: string) => {
  switch (priority) {
    case "Urgent":
      return "bg-red-100 text-red-700";
    case "High":
      return "bg-yellow-100 text-yellow-700";
    case "Medium":
      return "bg-green-100 text-green-700";
    case "Low":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const fmt = (d?: string) => (d ? format(new Date(d), "MMM d, yyyy") : "—");

const TaskCard = ({ task }: Props) => {
  const tags = task.tags ? task.tags.split(",") : [];
  const attachment = task.attachments?.[0];

  return (
    <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow transition hover:shadow-md dark:bg-dark-secondary dark:text-white">
      {attachment && (
        <Image
          src={`/${attachment.fileURL}`}
          alt={attachment.fileName ?? "attachment"}
          width={400}
          height={200}
          className="h-40 w-full object-cover"
        />
      )}

      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* status + priority */}
        <div className="flex flex-wrap items-center gap-2">
          {task.status && (
            <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-700 dark:bg-dark-tertiary dark:text-neutral-200">
              {task.status}
            </span>
          )}
          {task.priority && (
            <span
              className={`rounded-full px-2 py-1 text-xs font-semibold ${priorityStyle(task.priority)}`}
            >
              {task.priority}
            </span>
          )}
          <span className="ml-auto text-xs text-gray-400">#{task.id}</span>
        </div>

        {/* title + description */}
        <div>
          <h3 className="text-lg font-semibold">{task.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-neutral-400">
            {task.description || "No description provided"}
          </p>
        </div>

        {/* tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-700"
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        )}

        {/* dates */}
        <div className="text-xs text-gray-500 dark:text-neutral-400">
          {fmt(task.startDate)} → {fmt(task.dueDate)}
        </div>

        {/* people */}
        <div className="mt-auto flex items-center justify-between border-t border-gray-200 pt-3 text-xs dark:border-stroke-dark">
          <div>
            <span className="text-gray-400">Author</span>
            <p className="font-medium">{task.author?.username ?? "Unknown"}</p>
          </div>
          <div className="text-right">
            <span className="text-gray-400">Assignee</span>
            <p className="font-medium">
              {task.assignee?.username ?? "Unassigned"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;