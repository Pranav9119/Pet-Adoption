package com.examly.springapp.config;

import com.examly.springapp.model.Pet;
import com.examly.springapp.repository.PetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private PetRepository petRepository;

    @Override
    public void run(String... args) throws Exception {
        // Only initialize if no pets exist
        if (petRepository.count() == 0) {
            initializePets();
        }
    }

    private void initializePets() {
        // Dogs
        Pet pet1 = new Pet();
        pet1.setName("Buddy");
        pet1.setSpecies("Dog");
        pet1.setBreed("Golden Retriever");
        pet1.setAge(3);
        pet1.setDescription("Friendly and energetic Golden Retriever. Loves playing fetch and going for walks.");
        pet1.setImageUrl("https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&fit=crop");
        pet1.setAdoptionStatus("Available");
        petRepository.save(pet1);

        Pet pet2 = new Pet();
        pet2.setName("Max");
        pet2.setSpecies("Dog");
        pet2.setBreed("German Shepherd");
        pet2.setAge(2);
        pet2.setDescription("Intelligent and loyal German Shepherd. Great with families and very protective.");
        pet2.setImageUrl("https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=400&fit=crop");
        pet2.setAdoptionStatus("Available");
        petRepository.save(pet2);

        Pet pet3 = new Pet();
        pet3.setName("Nila");
        pet3.setSpecies("Dog");
        pet3.setBreed("shih tzu");
        pet3.setAge(1);
        pet3.setDescription("Beautiful and playful Husky. Loves cold weather and outdoor activities.");
        pet3.setImageUrl("https://images.unsplash.com/photo-1547407139-3c921a64105e?w=400&fit=crop&auto=format");
        pet3.setAdoptionStatus("Available");
        petRepository.save(pet3);

        // Cats
        Pet pet4 = new Pet();
        pet4.setName("Whiskers");
        pet4.setSpecies("Cat");
        pet4.setBreed("Persian");
        pet4.setAge(4);
        pet4.setDescription("Calm and elegant Persian cat. Enjoys quiet time and gentle attention.");
        pet4.setImageUrl("https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&fit=crop");
        pet4.setAdoptionStatus("Available");
        petRepository.save(pet4);

        Pet pet5 = new Pet();
        pet5.setName("Shadow");
        pet5.setSpecies("Cat");
        pet5.setBreed("Maine Coon");
        pet5.setAge(2);
        pet5.setDescription("Large and friendly Maine Coon. Very social and loves to be around people.");
        pet5.setImageUrl("https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&fit=crop");
        pet5.setAdoptionStatus("Available");
        petRepository.save(pet5);

        Pet pet6 = new Pet();
        pet6.setName("Mittens");
        pet6.setSpecies("Cat");
        pet6.setBreed("Siamese");
        pet6.setAge(3);
        pet6.setDescription("Vocal and intelligent Siamese cat. Very affectionate and playful.");
        pet6.setImageUrl("https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&fit=crop");
        pet6.setAdoptionStatus("Available");
        petRepository.save(pet6);

        // Other animals
        Pet pet7 = new Pet();
        pet7.setName("Fluffy");
        pet7.setSpecies("Rabbit");
        pet7.setBreed("Holland Lop");
        pet7.setAge(1);
        pet7.setDescription("Adorable Holland Lop rabbit. Gentle and great with children.");
        pet7.setImageUrl("https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&fit=crop");
        pet7.setAdoptionStatus("Available");
        petRepository.save(pet7);

        Pet pet8 = new Pet();
        pet8.setName("Polly");
        pet8.setSpecies("Bird");
        pet8.setBreed("African Grey Parrot");
        pet8.setAge(5);
        pet8.setDescription("Intelligent African Grey Parrot. Can learn to talk and very social.");
        pet8.setImageUrl("https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&fit=crop");
        pet8.setAdoptionStatus("Available");
        petRepository.save(pet8);

        System.out.println("Database initialized with " + petRepository.count() + " pets!");
    }
}
