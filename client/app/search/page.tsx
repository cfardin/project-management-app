"use client";

import { useSearchQuery } from "@/state/api";
import { useEffect, useMemo, useState } from "react";
import { debounce } from "lodash";
import Header from "../Component/header/Header";
import TaskCard from "../Component/taskCard/TaskCard";
import ProjectCard from "../Component/projectCard/ProjectCard";
import UserCard from "../Component/userCard/userCard";

const Search = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const {
        data: searchResults,
        isLoading,
        isError,
    } = useSearchQuery(searchTerm, {
        skip: searchTerm.length < 3,
    });

    // const handleSearch = debounce(
    //     (event: React.ChangeEvent<HTMLInputElement>) => {
    //         setSearchTerm(event.target.value);
    //     },
    //     500,
    // );

    // useEffect(() => {
    //     return handleSearch.cancel;
    // }, [handleSearch.cancel]);

    const handleSearch = useMemo(
        () =>
            debounce((e: React.ChangeEvent<HTMLInputElement>) => {
                setSearchTerm(e.target.value);
            }, 500),
        [],
    );

    useEffect(() => handleSearch.cancel, [handleSearch]);

    return (
        <div className="p-8">
            <Header name="Search" />
            <div>
                <input
                    type="text"
                    placeholder="Search..."
                    className="w-1/2 rounded border p-3 shadow"
                    onChange={handleSearch}
                />
            </div>
            <div className="p-5">
                {isLoading && <p>Loading...</p>}
                {isError && (
                    <p>Error occurred while fetching search results.</p>
                )}
                {!isLoading && !isError && searchResults && (
                    <div>
                        {searchResults.tasks &&
                            searchResults.tasks?.length > 0 && <h2>Tasks</h2>}
                        {searchResults.tasks?.map((task) => (
                            <TaskCard key={task.id} task={task} />
                        ))}

                        {searchResults.projects &&
                            searchResults.projects?.length > 0 && (
                                <h2>Projects</h2>
                            )}
                        {searchResults.projects?.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}

                        {searchResults.users &&
                            searchResults.users?.length > 0 && <h2>Users</h2>}
                        {searchResults.users?.map((user) => (
                            <UserCard key={user.userId} user={user} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Search;
