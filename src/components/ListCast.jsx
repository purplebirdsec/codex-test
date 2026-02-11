function ListCast({ cast, onChoice }) {

  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))",
      gap: "1rem",
      marginBottom: '1rem'
    }}>
      {
        cast.map(member => (
          <button
            type="button"
            onClick={() => { onChoice(member) }}
            key={member.id}
            data-tooltip={member.name}
            style={{
              all: 'unset',
              cursor: 'pointer'
            }}
            aria-label={`View details for ${member.name}`}
          >
            <img src={`images/${member.slug}_tn.svg`} alt={member.name} />
          </button>
        ))
      }
    </div>
  )
}

export default ListCast;