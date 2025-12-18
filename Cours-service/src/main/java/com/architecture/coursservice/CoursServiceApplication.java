package com.architecture.coursservice;

import com.architecture.coursservice.entities.Cours;
import com.architecture.coursservice.repositories.CoursRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;

import java.time.LocalDateTime;
import java.util.List;

@SpringBootApplication
@EnableDiscoveryClient
public class CoursServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(CoursServiceApplication.class, args);
    }

//    @Bean
//    CommandLineRunner commandLineRunner(CoursRepository coursRepository) {
//        return args -> {
//            // Créer des cours de test
//            List<Cours> cours = List.of(
//                    Cours.builder()
//                            .titre("Introduction à Spring Boot")
//                            .description("Apprenez les bases de Spring Boot")
//                            .professeurId(1L)
//                            .contenu("Contenu du cours Spring Boot...")
//                            .videoUrl("https://youtube.com/watch?v=example1")
//                            .niveau("Débutant")
//                            .duree(10.5)
//                            .dateCreation(LocalDateTime.now())
//                            .actif(true)
//                            .build(),
//
//                    Cours.builder()
//                            .titre("Microservices avec Spring Cloud")
//                            .description("Architecture microservices avancée")
//                            .professeurId(1L)
//                            .contenu("Contenu du cours Microservices...")
//                            .videoUrl("https://youtube.com/watch?v=example2")
//                            .niveau("Avancé")
//                            .duree(20.0)
//                            .dateCreation(LocalDateTime.now())
//                            .actif(true)
//                            .build(),
//
//                    Cours.builder()
//                            .titre("Java 17 - Les Nouveautés")
//                            .description("Découvrez les nouvelles fonctionnalités de Java 17")
//                            .professeurId(2L)
//                            .contenu("Contenu du cours Java 17...")
//                            .videoUrl("https://youtube.com/watch?v=example3")
//                            .niveau("Intermédiaire")
//                            .duree(8.0)
//                            .dateCreation(LocalDateTime.now())
//                            .actif(true)
//                            .build(),
//
//                    Cours.builder()
//                            .titre("Base de données MySQL")
//                            .description("Maîtrisez MySQL de A à Z")
//                            .professeurId(2L)
//                            .contenu("Contenu du cours MySQL...")
//                            .videoUrl("https://youtube.com/watch?v=example4")
//                            .niveau("Débutant")
//                            .duree(15.0)
//                            .dateCreation(LocalDateTime.now())
//                            .actif(true)
//                            .build());
//
//            coursRepository.saveAll(cours);
//            System.out.println("✅ " + cours.size() + " cours créés avec succès !");
//        };
//    }
}
