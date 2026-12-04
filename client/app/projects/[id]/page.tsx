"use client";

import React, { use, useState } from "react";
import ProjectHeader from "@/app/projects/projectHeader";
import BoardView from "../boardView";
import ListView from "../listView";
import Timeline from "../timelineView";
import TableView from "../tableView";
import ModalNewTask from "@/app/Component/modalNewTask/ModalNewTask";

type Props = {
    params: Promise<{ id: string }>;
};

const Project = ({ params }: Props) => {
    const { id } = use(params);
    const [activeTab, setActiveTab] = useState("Board");
    const [isModalNewTaskOpen, setIsModalNewTaskOpen] = useState(false);

    return (
        <div>
            <ModalNewTask
                isOpen={isModalNewTaskOpen}
                onClose={() => setIsModalNewTaskOpen(false)}
                id={id}
            />
            <ProjectHeader activeTab={activeTab} setActiveTab={setActiveTab} />
            {activeTab === "Board" && (
                <BoardView
                    id={id}
                    setIsModalNewTaskOpen={setIsModalNewTaskOpen}
                ></BoardView>
            )}
            {activeTab === "List" && (
                <ListView
                    id={id}
                    setIsModalNewTaskOpen={setIsModalNewTaskOpen}
                ></ListView>
            )}
            {activeTab === "Timeline" && (
                <Timeline
                    id={id}
                    setIsModalNewTaskOpen={setIsModalNewTaskOpen}
                ></Timeline>
            )}
            {activeTab === "Table" && (
                <TableView
                    id={id}
                    setIsModalNewTaskOpen={setIsModalNewTaskOpen}
                ></TableView>
            )}
        </div>
    );
};

export default Project;
