#!/usr/bin/env python3
import json
import os

# List of 100 (country_en, capital_en, [distractors_en], country_fr, capital_fr, [distractors_fr])
CAPITALS = [
    ("Australia", "Canberra", ["Sydney", "Melbourne", "Brisbane"], "l'Australie", "Canberra", ["Sydney", "Melbourne", "Brisbane"]),
    ("Canada", "Ottawa", ["Toronto", "Montreal", "Vancouver"], "le Canada", "Ottawa", ["Toronto", "Montréal", "Vancouver"]),
    ("Brazil", "Brasília", ["Rio de Janeiro", "São Paulo", "Salvador"], "le Brésil", "Brasília", ["Rio de Janeiro", "São Paulo", "Salvador"]),
    ("Japan", "Tokyo", ["Kyoto", "Osaka", "Yokohama"], "le Japon", "Tokyo", ["Kyoto", "Osaka", "Yokohama"]),
    ("Egypt", "Cairo", ["Alexandria", "Giza", "Luxor"], "l'Égypte", "Le Caire", ["Alexandrie", "Gizeh", "Louxor"]),
    ("Germany", "Berlin", ["Munich", "Frankfurt", "Hamburg"], "l'Allemagne", "Berlin", ["Munich", "Francfort", "Hambourg"]),
    ("Argentina", "Buenos Aires", ["Córdoba", "Rosario", "Mendoza"], "l'Argentine", "Buenos Aires", ["Córdoba", "Rosario", "Mendoza"]),
    ("South Korea", "Seoul", ["Busan", "Incheon", "Daegu"], "la Corée du Sud", "Séoul", ["Busan", "Incheon", "Daegu"]),
    ("Kenya", "Nairobi", ["Mombasa", "Kisumu", "Nakuru"], "le Kenya", "Nairobi", ["Mombasa", "Kisumu", "Nakuru"]),
    ("Norway", "Oslo", ["Bergen", "Trondheim", "Stavanger"], "la Norvège", "Oslo", ["Bergen", "Trondheim", "Stavanger"]),
    ("Turkey", "Ankara", ["Istanbul", "Izmir", "Antalya"], "la Turquie", "Ankara", ["Istanbul", "Izmir", "Antalya"]),
    ("Thailand", "Bangkok", ["Chiang Mai", "Phuket", "Pattaya"], "la Thaïlande", "Bangkok", ["Chiang Mai", "Phuket", "Pattaya"]),
    ("Morocco", "Rabat", ["Casablanca", "Marrakech", "Fez"], "le Maroc", "Rabat", ["Casablanca", "Marrakech", "Fès"]),
    ("Switzerland", "Bern", ["Zurich", "Geneva", "Basel"], "la Suisse", "Berne", ["Zurich", "Genève", "Bâle"]),
    ("New Zealand", "Wellington", ["Auckland", "Christchurch", "Hamilton"], "la Nouvelle-Zélande", "Wellington", ["Auckland", "Christchurch", "Hamilton"]),
    ("Chile", "Santiago", ["Valparaíso", "Concepción", "La Serena"], "le Chili", "Santiago", ["Valparaíso", "Concepción", "La Serena"]),
    ("India", "New Delhi", ["Mumbai", "Kolkata", "Bengaluru"], "l'Inde", "New Delhi", ["Mumbai", "Calcutta", "Bangalore"]),
    ("Portugal", "Lisbon", ["Porto", "Coimbra", "Braga"], "le Portugal", "Lisbonne", ["Porto", "Coimbra", "Braga"]),
    ("Poland", "Warsaw", ["Kraków", "Gdańsk", "Wrocław"], "la Pologne", "Varsovie", ["Cracovie", "Gdańsk", "Wrocław"]),
    ("Vietnam", "Hanoi", ["Ho Chi Minh City", "Da Nang", "Hue"], "le Viêt Nam", "Hanoï", ["Hô Chi Minh-Ville", "Da Nang", "Hué"]),
    ("Greece", "Athens", ["Thessaloniki", "Patras", "Heraklion"], "la Grèce", "Athènes", ["Thessalonique", "Patras", "Héraklion"]),
    ("Sweden", "Stockholm", ["Gothenburg", "Malmö", "Uppsala"], "la Suède", "Stockholm", ["Göteborg", "Malmö", "Uppsala"]),
    ("Austria", "Vienna", ["Salzburg", "Innsbruck", "Graz"], "l'Autriche", "Vienne", ["Salzbourg", "Innsbruck", "Graz"]),
    ("Belgium", "Brussels", ["Antwerp", "Ghent", "Bruges"], "la Belgique", "Bruxelles", ["Anvers", "Gand", "Bruges"]),
    ("Netherlands", "Amsterdam", ["Rotterdam", "The Hague", "Utrecht"], "les Pays-Bas", "Amsterdam", ["Rotterdam", "La Haye", "Utrecht"]),
    ("Spain", "Madrid", ["Barcelona", "Seville", "Valencia"], "l'Espagne", "Madrid", ["Barcelone", "Séville", "Valence"]),
    ("Italy", "Rome", ["Milan", "Florence", "Naples"], "l'Italie", "Rome", ["Milan", "Florence", "Naples"]),
    ("United Kingdom", "London", ["Edinburgh", "Manchester", "Birmingham"], "le Royaume-Uni", "Londres", ["Édimbourg", "Manchester", "Birmingham"]),
    ("Ireland", "Dublin", ["Cork", "Galway", "Limerick"], "l'Irlande", "Dublin", ["Cork", "Galway", "Limerick"]),
    ("Denmark", "Copenhagen", ["Aarhus", "Odense", "Aalborg"], "le Danemark", "Copenhague", ["Aarhus", "Odense", "Aalborg"]),
    ("Finland", "Helsinki", ["Espoo", "Tampere", "Turku"], "la Finlande", "Helsinki", ["Espoo", "Tampere", "Turku"]),
    ("Iceland", "Reykjavik", ["Akureyri", "Keflavik", "Hafnarfjordur"], "l'Islande", "Reykjavik", ["Akureyri", "Keflavik", "Hafnarfjörður"]),
    ("Mexico", "Mexico City", ["Guadalajara", "Monterrey", "Puebla"], "le Mexique", "Mexico", ["Guadalajara", "Monterrey", "Puebla"]),
    ("Colombia", "Bogotá", ["Medellín", "Cali", "Barranquilla"], "la Colombie", "Bogota", ["Medellín", "Cali", "Barranquilla"]),
    ("Peru", "Lima", ["Cusco", "Arequipa", "Trujillo"], "le Pérou", "Lima", ["Cusco", "Arequipa", "Trujillo"]),
    ("Venezuela", "Caracas", ["Maracaibo", "Valencia", "Barquisimeto"], "le Venezuela", "Caracas", ["Maracaibo", "Valencia", "Barquisimeto"]),
    ("Uruguay", "Montevideo", ["Punta del Este", "Salto", "Paysandú"], "l'Uruguay", "Montevideo", ["Punta del Este", "Salto", "Paysandú"]),
    ("Cuba", "Havana", ["Santiago de Cuba", "Camagüey", "Holguín"], "Cuba", "La Havane", ["Santiago de Cuba", "Camagüey", "Holguín"]),
    ("Jamaica", "Kingston", ["Montego Bay", "Spanish Town", "Portmore"], "la Jamaïque", "Kingston", ["Montego Bay", "Spanish Town", "Portmore"]),
    ("China", "Beijing", ["Shanghai", "Guangzhou", "Shenzhen"], "la Chine", "Pékin", ["Shanghai", "Canton", "Shenzhen"]),
    ("Indonesia", "Jakarta", ["Surabaya", "Bandung", "Medan"], "l'Indonésie", "Jakarta", ["Surabaya", "Bandung", "Medan"]),
    ("Philippines", "Manila", ["Cebu City", "Davao City", "Quezon City"], "les Philippines", "Manille", ["Cebu", "Davao", "Quezon City"]),
    ("Malaysia", "Kuala Lumpur", ["Penang", "Johor Bahru", "Kuching"], "la Malaisie", "Kuala Lumpur", ["Penang", "Johor Bahru", "Kuching"]),
    ("Singapore", "Singapore", ["Jurong", "Woodlands", "Tampines"], "Singapour", "Singapour", ["Jurong", "Woodlands", "Tampines"]),
    ("Pakistan", "Islamabad", ["Karachi", "Lahore", "Faisalabad"], "le Pakistan", "Islamabad", ["Karachi", "Lahore", "Faisalabad"]),
    ("Bangladesh", "Dhaka", ["Chittagong", "Khulna", "Rajshahi"], "le Bangladesh", "Dacca", ["Chittagong", "Khulna", "Rajshahi"]),
    ("Nigeria", "Abuja", ["Lagos", "Kano", "Ibadan"], "le Nigéria", "Abuja", ["Lagos", "Kano", "Ibadan"]),
    ("South Africa", "Pretoria", ["Cape Town", "Johannesburg", "Durban"], "l'Afrique du Sud", "Pretoria", ["Le Cap", "Johannesburg", "Durban"]),
    ("Ghana", "Accra", ["Kumasi", "Tamale", "Takoradi"], "le Ghana", "Accra", ["Kumasi", "Tamale", "Takoradi"]),
    ("Senegal", "Dakar", ["Saint-Louis", "Touba", "Thiès"], "le Sénégal", "Dakar", ["Saint-Louis", "Touba", "Thiès"]),
    ("Ivory Coast", "Yamoussoukro", ["Abidjan", "Bouaké", "San-Pédro"], "la Côte d'Ivoire", "Yamoussoukro", ["Abidjan", "Bouaké", "San-Pédro"]),
    ("Tanzania", "Dodoma", ["Dar es Salaam", "Arusha", "Mwanza"], "la Tanzanie", "Dodoma", ["Dar es Salaam", "Arusha", "Mwanza"]),
    ("Ethiopia", "Addis Ababa", ["Dire Dawa", "Gondar", "Mekelle"], "l'Éthiopie", "Addis-Abeba", ["Dire Dawa", "Gondar", "Mekelle"]),
    ("Algeria", "Algiers", ["Oran", "Constantine", "Annaba"], "l'Algérie", "Alger", ["Oran", "Constantine", "Annaba"]),
    ("Tunisia", "Tunis", ["Sfax", "Sousse", "Bizerte"], "la Tunisie", "Tunis", ["Sfax", "Sousse", "Bizerte"]),
    ("Saudi Arabia", "Riyadh", ["Jeddah", "Mecca", "Medina"], "l'Arabie saoudite", "Riyad", ["Djeddah", "La Mecque", "Médine"]),
    ("United Arab Emirates", "Abu Dhabi", ["Dubai", "Sharjah", "Ajman"], "les Émirats arabes unis", "Abou Dabi", ["Dubaï", "Charjah", "Ajman"]),
    ("Qatar", "Doha", ["Al Rayyan", "Al Wakrah", "Al Khor"], "le Qatar", "Doha", ["Al Rayyan", "Al Wakrah", "Al Khor"]),
    ("Jordan", "Amman", ["Zarqa", "Irbid", "Aqaba"], "la Jordanie", "Amman", ["Zarqa", "Irbid", "Aqaba"]),
    ("Lebanon", "Beirut", ["Tripoli", "Sidon", "Byblos"], "le Liban", "Beyrouth", ["Tripoli", "Saïda", "Byblos"]),
    ("Czech Republic", "Prague", ["Brno", "Ostrava", "Plzeň"], "la République tchèque", "Prague", ["Brno", "Ostrava", "Plzeň"]),
    ("Hungary", "Budapest", ["Debrecen", "Szeged", "Miskolc"], "la Hongrie", "Budapest", ["Debrecen", "Szeged", "Miskolc"]),
    ("Romania", "Bucharest", ["Cluj-Napoca", "Timișoara", "Iași"], "la Roumanie", "Bucarest", ["Cluj-Napoca", "Timișoara", "Iași"]),
    ("Bulgaria", "Sofia", ["Plovdiv", "Varna", "Burgas"], "la Bulgarie", "Sofia", ["Plovdiv", "Varna", "Bourgas"]),
    ("Croatia", "Zagreb", ["Split", "Dubrovnik", "Rijeka"], "la Croatie", "Zagreb", ["Split", "Dubrovnik", "Rijeka"]),
    ("Serbia", "Belgrade", ["Novi Sad", "Niš", "Kragujevac"], "la Serbie", "Belgrade", ["Novi Sad", "Niš", "Kragujevac"]),
    ("Ukraine", "Kyiv", ["Kharkiv", "Odesa", "Lviv"], "l'Ukraine", "Kiev", ["Kharkiv", "Odessa", "Lviv"]),
    ("Finland", "Helsinki", ["Tampere", "Turku", "Oulu"], "la Finlande", "Helsinki", ["Tampere", "Turku", "Oulu"]),
    ("Slovakia", "Bratislava", ["Košice", "Prešov", "Žilina"], "la Slovaquie", "Bratislava", ["Košice", "Prešov", "Žilina"]),
    ("Slovenia", "Ljubljana", ["Maribor", "Celje", "Kranj"], "la Slovénie", "Ljubljana", ["Maribor", "Celje", "Kranj"]),
    ("Estonia", "Tallinn", ["Tartu", "Narva", "Pärnu"], "l'Estonie", "Tallinn", ["Tartu", "Narva", "Pärnu"]),
    ("Latvia", "Riga", ["Daugavpils", "Liepāja", "Jelgava"], "la Lettonie", "Riga", ["Daugavpils", "Liepāja", "Jelgava"]),
    ("Lithuania", "Vilnius", ["Kaunas", "Klaipėda", "Šiauliai"], "la Lituanie", "Vilnius", ["Kaunas", "Klaipėda", "Šiauliai"]),
    ("Cyprus", "Nicosia", ["Limassol", "Larnaca", "Paphos"], "Chypre", "Nicosie", ["Limassol", "Larnaca", "Paphos"]),
    ("Malta", "Valletta", ["Sliema", "St. Julian's", "Birkirkara"], "Malte", "La Valette", ["Sliema", "San Ġiljan", "Birkirkara"]),
    ("Luxembourg", "Luxembourg City", ["Esch-sur-Alzette", "Differdange", "Dudelange"], "le Luxembourg", "Luxembourg", ["Esch-sur-Alzette", "Differdange", "Dudelange"]),
    ("Mongolia", "Ulaanbaatar", ["Erdenet", "Darkhan", "Choibalsan"], "la Mongolie", "Oulan-Bator", ["Erdenet", "Darkhan", "Tchoibalsan"]),
    ("Kazakhstan", "Astana", ["Almaty", "Shymkent", "Karaganda"], "le Kazakhstan", "Astana", ["Almaty", "Chymkent", "Karaganda"]),
    ("Uzbekistan", "Tashkent", ["Samarkand", "Bukhara", "Namangan"], "l'Ouzbékistan", "Tachkent", ["Samarcande", "Boukhara", "Namangan"]),
    ("Azerbaijan", "Baku", ["Ganja", "Sumqayit", "Mingachevir"], "l'Azerbaïdjan", "Bakou", ["Ganja", "Sumqayit", "Mingachevir"]),
    ("Georgia", "Tbilisi", ["Batumi", "Kutaisi", "Rustavi"], "la Géorgie", "Tbilissi", ["Batoumi", "Koutaïssi", "Roustavi"]),
    ("Armenia", "Yerevan", ["Gyumri", "Vanadzor", "Vagharshapat"], "l'Arménie", "Erevan", ["Gyumri", "Vanadzor", "Vagharchapat"]),
    ("Nepal", "Kathmandu", ["Pokhara", "Lalitpur", "Biratnagar"], "le Népal", "Katmandou", ["Pokhara", "Patan", "Biratnagar"]),
    ("Sri Lanka", "Sri Jayawardenepura Kotte", ["Colombo", "Kandy", "Galle"], "le Sri Lanka", "Sri Jayawardenepura Kotte", ["Colombo", "Kandy", "Galle"]),
    ("Cambodia", "Phnom Penh", ["Siem Reap", "Battambang", "Sihanoukville"], "le Cambodge", "Phnom Penh", ["Siem Reap", "Battambang", "Sihanoukville"]),
    ("Laos", "Vientiane", ["Luang Prabang", "Pakse", "Savannakhet"], "le Laos", "Vientiane", ["Luang Prabang", "Paksé", "Savannakhet"]),
    ("Myanmar", "Naypyidaw", ["Yangon", "Mandalay", "Bago"], "le Myanmar (Birmanie)", "Naypyidaw", ["Rangoun", "Mandalay", "Bago"]),
    ("Bolivia", "Sucre", ["La Paz", "Santa Cruz", "Cochabamba"], "la Bolivie", "Sucre", ["La Paz", "Santa Cruz", "Cochabamba"]),
    ("Paraguay", "Asunción", ["Ciudad del Este", "San Lorenzo", "Luque"], "le Paraguay", "Asuncion", ["Ciudad del Este", "San Lorenzo", "Luque"]),
    ("Ecuador", "Quito", ["Guayaquil", "Cuenca", "Santo Domingo"], "l'Équateur", "Quito", ["Guayaquil", "Cuenca", "Santo Domingo"]),
    ("Panama", "Panama City", ["Colón", "David", "Santiago"], "le Panama", "Panama", ["Colón", "David", "Santiago"]),
    ("Costa Rica", "San José", ["Alajuela", "Cartago", "Heredia"], "le Costa Rica", "San José", ["Alajuela", "Cartago", "Heredia"]),
    ("Guatemala", "Guatemala City", ["Antigua", "Quetzaltenango", "Escuintla"], "le Guatemala", "Guatemala", ["Antigua", "Quetzaltenango", "Escuintla"]),
    ("Honduras", "Tegucigalpa", ["San Pedro Sula", "Choloma", "La Ceiba"], "le Honduras", "Tegucigalpa", ["San Pedro Sula", "Choloma", "La Ceiba"]),
    ("Fiji", "Suva", ["Nadi", "Lautoka", "Labasa"], "les Fidji", "Suva", ["Nadi", "Lautoka", "Labasa"]),
    ("Papua New Guinea", "Port Moresby", ["Lae", "Mount Hagen", "Madang"], "la Papouasie-Nouvelle-Guinée", "Port Moresby", ["Lae", "Mount Hagen", "Madang"]),
    ("Madagascar", "Antananarivo", ["Toamasina", "Antsirabe", "Mahajanga"], "Madagascar", "Antananarivo", ["Toamasina", "Antsirabe", "Mahajanga"]),
    ("Cameroon", "Yaoundé", ["Douala", "Garoua", "Bamenda"], "le Cameroun", "Yaoundé", ["Douala", "Garoua", "Bamenda"]),
    ("Uganda", "Kampala", ["Entebbe", "Jinja", "Gulu"], "l'Ouganda", "Kampala", ["Entebbe", "Jinja", "Gulu"]),
    ("Rwanda", "Kigali", ["Butare", "Gisenyi", "Ruhengeri"], "le Rwanda", "Kigali", ["Butare", "Gisenyi", "Ruhengeri"]),
    ("Monaco", "Monaco", ["Monte Carlo", "La Condamine", "Fontvieille"], "Monaco", "Monaco", ["Monte-Carlo", "La Condamine", "Fontvieille"]),
    ("Liechtenstein", "Vaduz", ["Schaan", "Balzers", "Triesen"], "le Liechtenstein", "Vaduz", ["Schaan", "Balzers", "Triesen"]),
    ("Andorra", "Andorra la Vella", ["Escaldes-Engordany", "Encamp", "Sant Julià de Lòria"], "l'Andorre", "Andorre-la-Vieille", ["Les Escaldes", "Encamp", "Sant Julià de Lòria"]),
    ("San Marino", "San Marino", ["Serravalle", "Borgo Maggiore", "Domagnano"], "Saint-Marin", "Saint-Marin", ["Serravalle", "Borgo Maggiore", "Domagnano"]),
    ("Paraguay", "Asunción", ["Ciudad del Este", "San Lorenzo", "Luque"], "le Paraguay", "Asuncion", ["Ciudad del Este", "San Lorenzo", "Luque"])
]

def main():
    # Deduplicate by country
    seen = set()
    filtered = []
    for row in CAPITALS:
        if row[0] not in seen:
            seen.add(row[0])
            filtered.append(row)
    
    print(f"Total unique countries: {len(filtered)}")
    assert len(filtered) >= 100, f"Only {len(filtered)} items!"
    items = filtered[:100]

    questions = []
    strings_fr = []

    for c_en, cap_en, dist_en, c_fr, cap_fr, dist_fr in items:
        q_en = {
            "inquiry": f"What is the capital city of {c_en}?",
            "options": [cap_en] + dist_en[:3],
            "score": 0,
            "total": 0
        }
        q_fr = {
            "inquiry": f"Quelle est la capitale de {c_fr} ?",
            "options": [cap_fr] + dist_fr[:3]
        }
        questions.append(q_en)
        strings_fr.append(q_fr)

    output = {
        "name": "World Capitals",
        "slug": "world-capitals",
        "category": "geography",
        "popular": True,
        "created_at": "2026-10-26T17:40:00Z",
        "questions": questions,
        "strings": {
            "fr": strings_fr
        }
    }

    out_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "seeds", "world-capitals.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(output, f, ensure_ascii=False, indent=2)
    print(f"Wrote {len(questions)} questions to {out_path}")

if __name__ == "__main__":
    main()
