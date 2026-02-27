function Toolbar({ filters, selected, onSelectFilter}) {
    return (
        <div className="toolbar-container">
            {filters.map((filter) => (
                <button
                    key={filter}
                    className={
                        "filter-btn" + " " + (filter === selected ? "filter-btn_active" : "")
                    }
                    onClick={() => onSelectFilter(filter)}
                >{filter}
                </button>
            ))}
        </div>
    )
}

export default Toolbar;