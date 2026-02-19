export default function Card({ hero }) {
    return (
        <li key={hero.id} className="card-item">
            <div className="card">
                <img src={hero.image} alt={hero.name} />
                <div className="card-info">
                    <h2>{hero.name}</h2>
                    <p> <strong>Class:</strong> {hero.class}</p>
                    <p><strong> Age:</strong> {hero.age}</p>
                    <p><strong> Superpower:</strong> {hero.superpower}</p>
                    <p><strong> Weapon:</strong> {hero.weapon}</p>
                </div>
            </div>
        </li>
    );
}